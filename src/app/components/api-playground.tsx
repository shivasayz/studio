"use client";

import { useState, useEffect, useTransition } from "react";
import ApiRequestPanel from "./api-request-panel";
import ServerCodePanel from "./server-code-panel";
import DatabasePanel from "./database-panel";
import ResponsePanel from "./response-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { generateServerCode } from "@/lib/actions";
import { getIntelligentErrorSuggestions } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { ServerCodeGeneratorInput } from "@/ai/flows/server-code-generator-flow";
import type { IntelligentErrorSuggestionsOutput } from "@/ai/flows/intelligent-error-suggestions-flow";
import AiSuggestionDialog from "./ai-suggestion-dialog";

const defaultDatabase = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

const defaultRequest = {
  method: "GET",
  url: "/api/users",
  headers: [{ key: "Authorization", value: "Bearer YOUR_JWT_TOKEN" }],
  body: JSON.stringify({ name: "Charlie", email: "charlie@example.com" }, null, 2),
};

const defaultServer = {
    language: "Node.js Express",
    code: ""
}

export default function ApiPlayground() {
  const [requestConfig, setRequestConfig] = useState(defaultRequest);
  const [serverConfig, setServerConfig] = useState(defaultServer);
  const [database, setDatabase] = useState(defaultDatabase);
  const [response, setResponse] = useState({ status: 0, statusText: "", headers: {}, body: "" });
  const [isSending, setIsSending] = useState(false);
  const [isGenerating, startGeneratingTransition] = useTransition();
  const [isDebugging, startDebuggingTransition] = useTransition();
  const [aiSuggestions, setAiSuggestions] = useState<IntelligentErrorSuggestionsOutput | null>(null);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);


  const { toast } = useToast();

  const handleGenerateCode = async (language: string) => {
    setServerConfig(prev => ({...prev, language}));
    startGeneratingTransition(async () => {
      try {
        const payload = ['POST', 'PUT', 'PATCH'].includes(requestConfig.method) ? requestConfig.body : undefined;
        let action = 'interact with the database';
        let endpoint = requestConfig.url;

        switch (requestConfig.method) {
            case 'GET': action = endpoint.includes('/:id') ? 'retrieve a single user' : 'retrieve all users'; break;
            case 'POST': action = 'insert new user into the database'; break;
            case 'PUT': action = 'update a user in the database'; break;
            case 'DELETE': action = 'delete a user from the database'; break;
            case 'PATCH': action = 'partially update a user in the database'; break;
        }

        const input: ServerCodeGeneratorInput = {
            requestType: requestConfig.method as 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
            language: language,
            endpoint: endpoint,
            payloadExample: payload,
            databaseAction: action,
        };
        const result = await generateServerCode(input);
        setServerConfig(prev => ({...prev, code: result.codeSnippet}));
      } catch (error) {
        console.error("Error generating code:", error);
        toast({
          variant: "destructive",
          title: "Error Generating Code",
          description: "Could not generate server code. Please try again.",
        });
      }
    });
  };

  useEffect(() => {
    handleGenerateCode(serverConfig.language);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestConfig.method]);

  const handleSendRequest = () => {
    setIsSending(true);
    setResponse({ status: 0, statusText: "", headers: {}, body: "" });

    // Simulate API call with a delay
    setTimeout(() => {
      try {
        if (requestConfig.url === "/api/users") {
          switch (requestConfig.method) {
            case "GET":
              setResponse({
                status: 200,
                statusText: "OK",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(database.users, null, 2),
              });
              break;
            case "POST":
              const newUser = JSON.parse(requestConfig.body);
              const newId = (database.users.length > 0 ? Math.max(...database.users.map(u => u.id)) : 0) + 1;
              const userWithId = { id: newId, ...newUser };
              setDatabase(prevDb => ({ ...prevDb, users: [...prevDb.users, userWithId] }));
              setResponse({
                status: 201, statusText: "Created", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userWithId, null, 2),
              });
              break;
            case "PUT":
              const updatedUserPayload = JSON.parse(requestConfig.body);
              const usersToUpdate = [...database.users];
              if (usersToUpdate.length > 0) {
                usersToUpdate[0] = { ...usersToUpdate[0], ...updatedUserPayload, id: usersToUpdate[0].id };
                setDatabase({ users: usersToUpdate });
                setResponse({
                    status: 200, statusText: "OK", headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(usersToUpdate[0], null, 2),
                });
              } else { throw new Error('No users to update.'); }
              break;
            case "DELETE":
              const usersToDelete = [...database.users];
              if (usersToDelete.length > 0) {
                  usersToDelete.shift();
                  setDatabase({ users: usersToDelete });
                  setResponse({ status: 204, statusText: "No Content", headers: {}, body: "" });
              } else { throw new Error('No users to delete.'); }
              break;
            case "PATCH":
              const patchPayload = JSON.parse(requestConfig.body);
              const usersToPatch = [...database.users];
              if (usersToPatch.length > 0) {
                  usersToPatch[0] = { ...usersToPatch[0], ...patchPayload };
                  setDatabase({ users: usersToPatch });
                  setResponse({
                      status: 200, statusText: "OK", headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(usersToPatch[0], null, 2),
                  });
              } else { throw new Error('No users to patch.'); }
              break;
            default:
              throw new Error(`Method ${requestConfig.method} not allowed on ${requestConfig.url}`);
          }
        } else {
            throw new Error(`Endpoint ${requestConfig.url} not found`);
        }
      } catch (error: any) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        setResponse({
          status: error.message.includes('not found') ? 404 : 400,
          statusText: error.message.includes('not found') ? 'Not Found' : 'Bad Request',
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: errorMessage }, null, 2),
        });
        toast({
            variant: "destructive",
            title: "Request Failed",
            description: errorMessage,
        });
      } finally {
        setIsSending(false);
      }
    }, 1000);
  };
  
  const handleDebug = () => {
    startDebuggingTransition(async () => {
        try {
            const result = await getIntelligentErrorSuggestions({
                serverCode: {
                    language: serverConfig.language,
                    code: serverConfig.code,
                },
                requestConfig: {
                    method: requestConfig.method as 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
                    url: `http://localhost:3000${requestConfig.url}`,
                    headers: JSON.stringify(Object.fromEntries(requestConfig.headers.map(h => [h.key, h.value]))),
                    payload: ['POST', 'PUT', 'PATCH'].includes(requestConfig.method) ? requestConfig.body : undefined,
                },
                errorMessage: response.status >= 400 ? response.body : undefined,
                contextDescription: "I am a beginner developer trying to understand how an API request works and how it affects the server-side code and database."
            });
            setAiSuggestions(result);
            setIsSuggestionOpen(true);
        } catch (error) {
            console.error("Error getting suggestions:", error);
            toast({
                variant: "destructive",
                title: "Error Getting Suggestions",
                description: "Could not get AI suggestions. Please try again.",
            });
        }
    });
  }

  const handleReset = () => {
    setRequestConfig(defaultRequest);
    setDatabase(defaultDatabase);
    setServerConfig(defaultServer);
    handleGenerateCode(defaultServer.language);
    setResponse({ status: 0, statusText: "", headers: {}, body: "" });
    toast({
        title: "Playground Reset",
        description: "The playground has been reset to its initial state.",
    });
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 h-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
        <div className="md:col-span-1 h-full">
          <ApiRequestPanel 
            key={requestConfig.method}
            requestConfig={requestConfig}
            setRequestConfig={setRequestConfig}
            isSending={isSending}
            onSend={handleSendRequest}
            onReset={handleReset}
          />
        </div>
        <div className="md:col-span-2 h-full flex flex-col gap-6">
            <div className="flex-[2]">
                <ServerCodePanel 
                    serverConfig={serverConfig}
                    setServerConfig={setServerConfig}
                    isGenerating={isGenerating}
                    onGenerate={handleGenerateCode}
                    isDebugging={isDebugging}
                    onDebug={handleDebug}
                />
            </div>
            <div className="flex-1">
                <Tabs defaultValue="response" className="h-full flex flex-col">
                    <TabsList>
                        <TabsTrigger value="response">Response</TabsTrigger>
                        <TabsTrigger value="database">Database</TabsTrigger>
                    </TabsList>
                    <TabsContent value="response" className="flex-1 -mt-px">
                        <ResponsePanel response={response} isSending={isSending} />
                    </TabsContent>
                    <TabsContent value="database" className="flex-1 -mt-px">
                        <DatabasePanel database={database} />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
      </div>
      {aiSuggestions && <AiSuggestionDialog open={isSuggestionOpen} onOpenChange={setIsSuggestionOpen} suggestions={aiSuggestions} />}
    </div>
  );
}
