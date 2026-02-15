"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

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
    if (status >= 200 && status < 300) return "bg-green-100 text-green-800 border-green-200";
    if (status >= 400 && status < 500) return "bg-red-100 text-red-800 border-red-200";
    if (status >= 500) return "bg-red-100 text-red-800 border-red-200";
    return "bg-secondary text-secondary-foreground";
  };

  return (
    <Card className="w-full h-full flex flex-col shadow-none rounded-none border-none">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <Icons.braces className="w-5 h-5" />
                Response
            </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col min-h-0 pt-0">
        {response.status === 0 && !isSending ? (
            <div className="text-center text-muted-foreground flex-1 flex items-center justify-center rounded-lg bg-muted/40 border-dashed border-2">
                <p>Send a request to see the response here.</p>
            </div>
        ) : isSending ? (
            <div className="flex items-center justify-center flex-1">
                <Icons.spinner className="w-8 h-8 animate-spin text-primary" />
            </div>
        ) : (
            <div className="space-y-4 flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-4">
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <Badge variant="outline" className={getStatusBadgeVariant(response.status)}>
                        {response.status} {response.statusText}
                    </Badge>
                </div>

                <div className="flex-1 flex flex-col min-h-0">
                    <Label htmlFor="response-body" className="inline-block mb-2">Body</Label>
                    <div className="relative mt-0 flex-1">
                        <ScrollArea className="h-full rounded-md border bg-muted/40">
                            <pre id="response-body" className="text-sm font-code p-4 whitespace-pre-wrap">{response.body || "No body content."}</pre>
                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleCopy}>
                                {copySuccess ? <Icons.check className="w-4 h-4 text-accent" /> : <Icons.clipboard className="w-4 h-4" />}
                            </Button>
                        </ScrollArea>
                    </div>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="headers">
                      <AccordionTrigger className="py-2 text-sm font-medium -ml-2 px-2 hover:bg-muted rounded-md">Headers</AccordionTrigger>
                      <AccordionContent>
                        <ScrollArea className="max-h-32">
                            <pre className="text-sm font-code p-3 mt-2 rounded-md bg-muted/40 border">{JSON.stringify(response.headers, null, 2)}</pre>
                        </ScrollArea>
                      </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        )}
        </CardContent>
    </Card>
  );
}
