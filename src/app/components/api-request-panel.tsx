"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type Header = { key: string; value: string };

type ApiRequestPanelProps = {
  requestConfig: {
    method: string;
    url: string;
    headers: Header[];
    body: string;
  };
  setRequestConfig: React.Dispatch<React.SetStateAction<typeof a.requestConfig>>;
  response: {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: string;
  };
  isSending: boolean;
  onSend: () => void;
  onReset: () => void;
};
// Alias for type reference
const a: ApiRequestPanelProps = {} as ApiRequestPanelProps;


export default function ApiRequestPanel({
  requestConfig,
  setRequestConfig,
  response,
  isSending,
  onSend,
  onReset
}: ApiRequestPanelProps) {
  const [activeTab, setActiveTab] = useState("request");
  const [copySuccess, setCopySuccess] = useState(false);

  const handleHeaderChange = (index: number, field: "key" | "value", value: string) => {
    const newHeaders = [...requestConfig.headers];
    newHeaders[index][field] = value;
    setRequestConfig(prev => ({ ...prev, headers: newHeaders }));
  };

  const addHeader = () => {
    setRequestConfig(prev => ({ ...prev, headers: [...prev.headers, { key: "", value: "" }] }));
  };

  const removeHeader = (index: number) => {
    const newHeaders = requestConfig.headers.filter((_, i) => i !== index);
    setRequestConfig(prev => ({ ...prev, headers: newHeaders }));
  };

  const handleCopy = () => {
    if (response.body) {
      navigator.clipboard.writeText(response.body);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };
  
  useEffect(() => {
    if (response.status > 0) {
      setActiveTab("response");
    }
  }, [response.status]);

  const getStatusBadgeVariant = (status: number) => {
    if (status >= 200 && status < 300) return "bg-accent text-accent-foreground";
    if (status >= 400) return "bg-destructive text-destructive-foreground";
    return "bg-secondary";
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <CardHeader className="flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.api className="w-6 h-6" />
            <CardTitle>API Request</CardTitle>
          </div>
          <TabsList>
            <TabsTrigger value="request">Request</TabsTrigger>
            <TabsTrigger value="response">Response</TabsTrigger>
          </TabsList>
        </CardHeader>
        <CardContent>
          <TabsContent value="request" className="space-y-4">
            <div className="flex gap-2">
              <div className="w-1/3">
                <Label htmlFor="method">Method</Label>
                <Select
                  value={requestConfig.method}
                  onValueChange={(value) => setRequestConfig(prev => ({ ...prev, method: value }))}
                >
                  <SelectTrigger id="method">
                    <SelectValue placeholder="Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GET">GET</SelectItem>
                    <SelectItem value="POST">POST</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-2/3">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  placeholder="/api/users"
                  value={requestConfig.url}
                  onChange={(e) => setRequestConfig(prev => ({ ...prev, url: e.target.value }))}
                />
              </div>
            </div>

            <Tabs defaultValue="headers" className="w-full">
              <TabsList>
                <TabsTrigger value="headers">Headers</TabsTrigger>
                {requestConfig.method === "POST" && <TabsTrigger value="body">Body</TabsTrigger>}
              </TabsList>
              <TabsContent value="headers" className="mt-4">
                <ScrollArea className="h-40">
                  <div className="space-y-2 pr-4">
                  {requestConfig.headers.map((header, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        placeholder="Key"
                        value={header.key}
                        onChange={(e) => handleHeaderChange(index, "key", e.target.value)}
                        className="font-code"
                      />
                      <Input
                        placeholder="Value"
                        value={header.value}
                        onChange={(e) => handleHeaderChange(index, "value", e.target.value)}
                        className="font-code"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeHeader(index)} disabled={requestConfig.headers.length === 1}>
                        <Icons.trash className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  </div>
                </ScrollArea>
                 <Button variant="outline" size="sm" onClick={addHeader} className="mt-2">
                  <Icons.plus className="mr-2 h-4 w-4" /> Add Header
                </Button>
              </TabsContent>
              {requestConfig.method === "POST" && (
                <TabsContent value="body" className="mt-4">
                  <Textarea
                    placeholder='{ "key": "value" }'
                    className="font-code h-40"
                    value={requestConfig.body}
                    onChange={(e) => setRequestConfig(prev => ({ ...prev, body: e.target.value }))}
                  />
                </TabsContent>
              )}
            </Tabs>
          </TabsContent>

          <TabsContent value="response" className="space-y-2">
            {response.status === 0 && !isSending ? (
              <div className="text-center text-muted-foreground py-10">
                <p>Send a request to see the response here.</p>
              </div>
            ) : isSending ? (
                <div className="flex items-center justify-center py-10">
                    <Icons.spinner className="w-8 h-8 animate-spin text-primary" />
                </div>
            ) : (
              <>
                <div className="flex items-center gap-4">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge variant="outline" className={getStatusBadgeVariant(response.status)}>
                        {response.status} {response.statusText}
                    </Badge>
                </div>
                <Tabs defaultValue="body" className="w-full">
                  <TabsList>
                    <TabsTrigger value="body">Body</TabsTrigger>
                    <TabsTrigger value="headers">Headers</TabsTrigger>
                  </TabsList>
                  <TabsContent value="body" className="mt-4 relative">
                    <ScrollArea className="h-48">
                        <pre className="text-sm font-code p-2 rounded-md bg-muted/50 whitespace-pre-wrap">{response.body}</pre>
                    </ScrollArea>
                    <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={handleCopy}>
                      {copySuccess ? <Icons.check className="w-4 h-4 text-accent" /> : <Icons.clipboard className="w-4 h-4" />}
                    </Button>
                  </TabsContent>
                  <TabsContent value="headers" className="mt-4">
                  <ScrollArea className="h-48">
                    <pre className="text-sm font-code p-2 rounded-md bg-muted/50">{JSON.stringify(response.headers, null, 2)}</pre>
                  </ScrollArea>
                  </TabsContent>
                </Tabs>
              </>
            )}
          </TabsContent>
        </CardContent>
        <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={onReset}>Reset</Button>
            <Button onClick={onSend} disabled={isSending}>
                {isSending ? <Icons.spinner className="animate-spin mr-2" /> : <Icons.send className="mr-2" />}
                Send Request
            </Button>
        </CardFooter>
      </Tabs>
    </Card>
  );
}
