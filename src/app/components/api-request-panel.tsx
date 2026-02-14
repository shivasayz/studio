"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";

type Header = { key: string; value: string };

type ApiRequestPanelProps = {
  requestConfig: {
    method: string;
    url: string;
    headers: Header[];
    body: string;
  };
  setRequestConfig: React.Dispatch<React.SetStateAction<ApiRequestPanelProps['requestConfig']>>;
  isSending: boolean;
  onSend: () => void;
  onReset: () => void;
};

export default function ApiRequestPanel({
  requestConfig,
  setRequestConfig,
  isSending,
  onSend,
  onReset
}: ApiRequestPanelProps) {
  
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

  return (
    <Card className="w-full max-w-2xl shadow-lg h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icons.api className="w-6 h-6" />
          <CardTitle>API Request</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1">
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
                    className="font-code h-40 resize-none"
                    value={requestConfig.body}
                    onChange={(e) => setRequestConfig(prev => ({ ...prev, body: e.target.value }))}
                  />
                </TabsContent>
              )}
            </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={onReset}>Reset</Button>
            <Button onClick={onSend} disabled={isSending}>
                {isSending ? <Icons.spinner className="animate-spin mr-2" /> : <Icons.send className="mr-2" />}
                Send Request
            </Button>
        </CardFooter>
    </Card>
  );
}
