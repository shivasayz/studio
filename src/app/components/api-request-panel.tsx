"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
  onResetLayout: () => void;
};

const methodStyles: { [key: string]: string } = {
  GET: "text-green-600 dark:text-green-400 font-semibold",
  POST: "text-orange-600 dark:text-orange-400 font-semibold",
  PUT: "text-blue-600 dark:text-blue-400 font-semibold",
  DELETE: "text-red-600 dark:text-red-400 font-semibold",
  PATCH: "text-purple-600 dark:text-purple-400 font-semibold",
};

const allMethods = ["GET", "POST", "PUT", "DELETE", "PATCH"];

export default function ApiRequestPanel({
  requestConfig,
  setRequestConfig,
  isSending,
  onSend,
  onReset,
  onResetLayout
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
    <Card className="w-full h-full flex flex-col shadow-none rounded-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Icons.api className="w-5 h-5" />
          API Request
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 overflow-y-auto pt-0">
            <div className="flex gap-2">
              <div className="w-1/3">
                <Label htmlFor="method">Method</Label>
                <Select
                  value={requestConfig.method}
                  onValueChange={(value) => {
                    const newUrl = ["PUT", "PATCH", "DELETE"].includes(value) ? "/api/users/1" : "/api/users";
                    setRequestConfig(prev => ({ ...prev, method: value, url: newUrl }));
                  }}
                >
                  <SelectTrigger id="method" className={methodStyles[requestConfig.method]}>
                    <SelectValue placeholder="Method" />
                  </SelectTrigger>
                  <SelectContent>
                    {allMethods.map(method => (
                      <SelectItem key={method} value={method} className={methodStyles[method]}>
                        {method}
                      </SelectItem>
                    ))}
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

            <div className="space-y-2">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="headers">
                  <AccordionTrigger className="py-2 text-sm font-medium -ml-2 px-2 hover:bg-muted rounded-md">Headers</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 pt-2">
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
                      <Button variant="outline" size="sm" onClick={addHeader} className="mt-2">
                        <Icons.plus className="mr-2 h-4 w-4" /> Add Header
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {['POST', 'PUT', 'PATCH'].includes(requestConfig.method) && (
                <div>
                  <Label htmlFor="body" className="inline-block mb-2">Body</Label>
                  <Textarea
                    id="body"
                    placeholder='{ "key": "value" }'
                    className="font-code h-40 resize-none"
                    value={requestConfig.body}
                    onChange={(e) => setRequestConfig(prev => ({ ...prev, body: e.target.value }))}
                  />
                </div>
              )}
            </div>
      </CardContent>
      <CardFooter className="flex justify-between">
            <div className='flex gap-2'>
              <Button variant="outline" onClick={onReset}>
                <Icons.reset className="mr-2" />
                Reset All
              </Button>
              <Button variant="outline" onClick={onResetLayout}>
                <Icons.resetLayout className="mr-2" />
                Reset Layout
              </Button>
            </div>
            <Button onClick={onSend} disabled={isSending} className="btn-gradient">
                {isSending ? <Icons.spinner className="animate-spin mr-2" /> : <Icons.send className="mr-2" />}
                Send Request
            </Button>
        </CardFooter>
    </Card>
  );
}
