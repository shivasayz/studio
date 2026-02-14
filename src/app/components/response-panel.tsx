"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type ResponsePanelProps = {
  response: {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: string;
  };
  isSending: boolean;
};

export default function ResponsePanel({ response, isSending }: ResponsePanelProps) {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = () => {
    if (response.body) {
      navigator.clipboard.writeText(response.body);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const getStatusBadgeVariant = (status: number) => {
    if (status >= 200 && status < 300) return "bg-accent text-accent-foreground";
    if (status >= 400) return "bg-destructive text-destructive-foreground";
    return "bg-secondary";
  };

  return (
    <Card className="w-full shadow-lg h-full flex flex-col">
        <CardHeader>
            <div className="flex items-center gap-2">
                <Icons.braces className="w-6 h-6" />
                <CardTitle>Response</CardTitle>
            </div>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col min-h-0">
        {response.status === 0 && !isSending ? (
            <div className="text-center text-muted-foreground flex-1 flex items-center justify-center">
            <p>Send a request to see the response here.</p>
            </div>
        ) : isSending ? (
            <div className="flex items-center justify-center flex-1">
                <Icons.spinner className="w-8 h-8 animate-spin text-primary" />
            </div>
        ) : (
            <div className="space-y-2 flex-1 flex flex-col min-h-0">
            <div className="flex items-center gap-4">
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant="outline" className={getStatusBadgeVariant(response.status)}>
                    {response.status} {response.statusText}
                </Badge>
            </div>
            <Tabs defaultValue="body" className="w-full flex-1 flex flex-col min-h-0">
                <TabsList>
                <TabsTrigger value="body">Body</TabsTrigger>
                <TabsTrigger value="headers">Headers</TabsTrigger>
                </TabsList>
                <TabsContent value="body" className="mt-4 relative flex-1">
                <ScrollArea className="h-full">
                    <pre className="text-sm font-code p-2 rounded-md bg-muted/50 whitespace-pre-wrap">{response.body}</pre>
                </ScrollArea>
                <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={handleCopy}>
                    {copySuccess ? <Icons.check className="w-4 h-4 text-accent" /> : <Icons.clipboard className="w-4 h-4" />}
                </Button>
                </TabsContent>
                <TabsContent value="headers" className="mt-4 flex-1">
                <ScrollArea className="h-full">
                    <pre className="text-sm font-code p-2 rounded-md bg-muted/50">{JSON.stringify(response.headers, null, 2)}</pre>
                </ScrollArea>
                </TabsContent>
            </Tabs>
            </div>
        )}
        </CardContent>
    </Card>
  );
}
