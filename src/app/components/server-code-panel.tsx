"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "./icons";
import { Skeleton } from "@/components/ui/skeleton";

type ServerCodePanelProps = {
  serverConfig: {
    language: string;
    code: string;
  };
  setServerConfig: React.Dispatch<React.SetStateAction<{ language: string; code: string; }>>;
  isGenerating: boolean;
  onGenerate: (language: string) => void;
  isDebugging: boolean;
  onDebug: () => void;
};

const languages = [
  "Node.js Express",
  "Python Flask",
  "Java Spring Boot"
];

export default function ServerCodePanel({
  serverConfig,
  setServerConfig,
  isGenerating,
  onGenerate,
  isDebugging,
  onDebug
}: ServerCodePanelProps) {
  return (
    <Card className="w-full shadow-lg h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.server className="w-6 h-6" />
            <CardTitle>Server Code</CardTitle>
          </div>
          <div className="w-[180px]">
            <Select
              value={serverConfig.language}
              onValueChange={onGenerate}
              disabled={isGenerating}
            >
              <SelectTrigger id="language">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map(lang => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        {isGenerating ? (
          <div className="space-y-2 flex-1 p-3 bg-slate-950 rounded-md">
            <Skeleton className="h-4 w-full bg-slate-800" />
            <Skeleton className="h-4 w-[80%] bg-slate-800" />
            <Skeleton className="h-4 w-full bg-slate-800" />
            <Skeleton className="h-4 w-[60%] bg-slate-800" />
            <Skeleton className="h-4 w-[90%] bg-slate-800" />
          </div>
        ) : (
          <Textarea
            placeholder="Your server code will appear here."
            className="font-code text-sm flex-1 resize-none bg-slate-950 text-slate-200 border-slate-800 focus-visible:ring-primary focus-visible:ring-offset-0 focus-visible:ring-offset-slate-950"
            value={serverConfig.code}
            onChange={(e) => setServerConfig(prev => ({ ...prev, code: e.target.value }))}
          />
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button variant="outline" onClick={onDebug} disabled={isDebugging}>
          {isDebugging ? <Icons.spinner className="animate-spin mr-2" /> : <Icons.brain className="mr-2" />}
          Debug with AI
        </Button>
      </CardFooter>
    </Card>
  );
}
