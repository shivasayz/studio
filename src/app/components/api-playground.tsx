"use client";

import { useState, useEffect, useTransition } from "react";
import ApiRequestPanel from "./api-request-panel";
import ServerCodePanel from "./server-code-panel";
import DatabasePanel from "./database-panel";
import ResponsePanel from "./response-panel";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Icons } from "./icons";

import { getIntelligentErrorSuggestions } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { IntelligentErrorSuggestionsOutput } from "@/ai/flows/intelligent-error-suggestions-flow";
import AiSuggestionDialog from "./ai-suggestion-dialog";

const staticCodeSnippets = {
  "Node.js Express": {
    GET: `const express = require('express');
const app = express();

// In a real app, you'd fetch this from a database.
const database = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// GET /api/users
app.get('/api/users', (req, res) => {
  res.json(database.users);
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    POST: `const express = require('express');
const app = express();
app.use(express.json());

// POST /api/users
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  // In a real app, you'd save this to a database and return the new user.
  newUser.id = Date.now(); // a simple way to generate an ID
  res.status(201).json(newUser);
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    PUT: `const express = require('express');
const app = express();
app.use(express.json());

// PUT /api/users
// Note: In a real app, you'd likely use /api/users/:id
app.put('/api/users', (req, res) => {
  const updatedData = req.body;
  // In a real app, you'd find the user by id and update them.
  console.log('Updating user with', updatedData);
  res.json({ ...updatedData });
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    DELETE: `const express = require('express');
const app = express();

// DELETE /api/users
// Note: In a real app, you'd likely use /api/users/:id
app.delete('/api/users', (req, res) => {
  // In a real app, you'd find the user by id and delete them.
  console.log('Deleting a user');
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    PATCH: `const express = require('express');
const app = express();
app.use(express.json());

// PATCH /api/users
// Note: In a real app, you'd likely use /api/users/:id
app.patch('/api/users', (req, res) => {
  const partialData = req.body;
  // In a real app, you'd find the user by id and apply the partial update.
  console.log('Partially updating user with', partialData);
  res.json({ ...partialData });
});

app.listen(3000, () => console.log('Server running on port 3000'));`
  },
  "Python Flask": {
    GET: `from flask import Flask, jsonify

app = Flask(__name__)

# In a real app, you'd fetch this from a database.
database = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify(database['users'])

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
    POST: `from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/users', methods=['POST'])
def add_user():
    new_user = request.get_json()
    # In a real app, you'd save this to a database.
    new_user['id'] = 3 # simple id
    return jsonify(new_user), 201

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
    PUT: `from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/users', methods=['PUT'])
def update_user():
    updated_data = request.get_json()
    # In a real app, find and update user
    print(f"Updating user with {updated_data}")
    return jsonify(updated_data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
    DELETE: `from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/api/users', methods=['DELETE'])
def delete_user():
    # In a real app, find and delete user
    print("Deleting a user")
    return '', 204

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
    PATCH: `from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/users', methods=['PATCH'])
def patch_user():
    patch_data = request.get_json()
    # In a real app, find and partially update user
    print(f"Patching user with {patch_data}")
    return jsonify(patch_data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)`
  },
  "Java Spring Boot": {
    GET: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.ArrayList;

@SpringBootApplication
@RestController
public class ApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiApplication.class, args);
    }

    @GetMapping("/api/users")
    public List<User> getUsers() {
        // In a real app, you'd fetch this from a database.
        List<User> users = new ArrayList<>();
        users.add(new User(1, "Alice", "alice@example.com"));
        users.add(new User(2, "Bob", "bob@example.com"));
        return users;
    }
}

class User {
    public int id;
    public String name;
    public String email;

    public User(int id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}`,
    POST: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

@SpringBootApplication
@RestController
public class ApiApplication {
    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PostMapping("/api/users")
    @ResponseStatus(HttpStatus.CREATED)
    public User addUser(@RequestBody User newUser) {
        // In a real app, save to DB and return the persisted user
        newUser.id = 3; // simple id
        return newUser;
    }
}

class User {
    public int id;
    public String name;
    public String email;
    // Default constructor for JSON deserialization
    public User() {}
    public User(int id, String name, String email) { this.id = id; this.name = name; this.email = email; }
}`,
    PUT: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class ApiApplication {
    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PutMapping("/api/users")
    public User updateUser(@RequestBody User userData) {
        // In a real app, find user by id and update
        System.out.println("Updating user with: " + userData.name);
        return userData;
    }
}

class User {
    public int id;
    public String name;
    public String email;
    public User() {}
    public User(int id, String name, String email) { this.id = id; this.name = name; this.email = email; }
}`,
    DELETE: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@SpringBootApplication
@RestController
public class ApiApplication {
    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @DeleteMapping("/api/users")
    public ResponseEntity<Void> deleteUser() {
        // In a real app, find user by id and delete
        System.out.println("Deleting a user");
        return ResponseEntity.noContent().build();
    }
}
`,
    PATCH: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class ApiApplication {
    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PatchMapping("/api/users")
    public java.util.Map<String, Object> patchUser(@RequestBody java.util.Map<String, Object> updates) {
        // In a real app, find user and apply updates
        System.out.println("Patching user with " + updates);
        return updates;
    }
}
`
  }
};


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
    code: staticCodeSnippets["Node.js Express"].GET,
}

export default function ApiPlayground() {
  const [requestConfig, setRequestConfig] = useState(defaultRequest);
  const [serverConfig, setServerConfig] = useState(defaultServer);
  const [database, setDatabase] = useState(defaultDatabase);
  const [response, setResponse] = useState({ status: 0, statusText: "", headers: {}, body: "" });
  const [isSending, setIsSending] = useState(false);
  const [isDebugging, startDebuggingTransition] = useTransition();
  const [aiSuggestions, setAiSuggestions] = useState<IntelligentErrorSuggestionsOutput | null>(null);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [panelGroupKey, setPanelGroupKey] = useState(Date.now());


  const { toast } = useToast();

  const handleGenerateCode = (language: string) => {
    if (language === "App Logs") {
        setServerConfig({ language, code: "// App logs will appear here after a request is made..." });
        return;
    }
    const method = requestConfig.method as keyof typeof staticCodeSnippets['Node.js Express'];
    const lang = language as keyof typeof staticCodeSnippets;
    const code = staticCodeSnippets[lang][method];
    setServerConfig({ language, code });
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
    setResponse({ status: 0, statusText: "", headers: {}, body: "" });
    setPanelGroupKey(Date.now());
    toast({
        title: "Playground Reset",
        description: "The playground has been reset to its initial state.",
    });
  }

  const handleResetLayout = () => {
    setPanelGroupKey(Date.now());
    toast({
        title: "Layout Reset",
        description: "The panel layout has been reset to default.",
    });
  }

  return (
    <div className="h-full">
      <ResizablePanelGroup direction="horizontal" className="h-full w-full" key={panelGroupKey}>
        <ResizablePanel defaultSize={35} minSize={25}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={55} minSize={30}>
              <ApiRequestPanel
                key={requestConfig.method}
                requestConfig={requestConfig}
                setRequestConfig={setRequestConfig}
                isSending={isSending}
                onSend={handleSendRequest}
                onReset={handleReset}
                onResetLayout={handleResetLayout}
              />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={45} minSize={20}>
              <ResponsePanel response={response} isSending={isSending} />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={65} minSize={30}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={50} minSize={30}>
              <ServerCodePanel
                serverConfig={serverConfig}
                setServerConfig={setServerConfig}
                onGenerate={handleGenerateCode}
                isDebugging={isDebugging}
                onDebug={handleDebug}
              />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
              <Tabs defaultValue="database" className="w-full h-full flex flex-col">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="database" className="data-[state=active]:bg-card data-[state=active]:shadow-none rounded-tl-lg">
                    <Icons.database className="w-4 h-4 mr-2" />
                    Database
                  </TabsTrigger>
                  <TabsTrigger value="app-logs" className="data-[state=active]:bg-card data-[state=active]:shadow-none rounded-tr-lg">
                    <Icons.book className="w-4 h-4 mr-2" />
                    App Logs
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="database" className="flex-1 mt-0">
                  <DatabasePanel
                    database={database}
                    setDatabase={setDatabase}
                  />
                </TabsContent>
                <TabsContent value="app-logs" className="flex-1 mt-0">
                    <Card className="w-full h-full flex flex-col shadow-none border-t-0 rounded-t-none">
                        <div className="flex-1 flex items-center justify-center text-muted-foreground p-4 text-center">
                            App logs will appear here after a request is made...
                        </div>
                    </Card>
                </TabsContent>
              </Tabs>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
      {aiSuggestions && (
        <AiSuggestionDialog
          open={isSuggestionOpen}
          onOpenChange={setIsSuggestionOpen}
          suggestions={aiSuggestions}
        />
      )}
    </div>
  );
}
