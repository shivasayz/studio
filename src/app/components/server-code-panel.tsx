"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Icons } from "./icons";

type ServerCodePanelProps = {
  serverConfig: {
    language: string;
    code: string;
  };
  setServerConfig: React.Dispatch<React.SetStateAction<{ language: string; code: string; }>>;
  onGenerate: (language: string) => void;
  isDebugging: boolean;
  onDebug: () => void;
};

const languages = [
  "Node.js Express",
  "Python FastAPI",
  "Java Spring Boot",
];

export default function ServerCodePanel({
  serverConfig,
  setServerConfig,
  onGenerate,
  isDebugging,
  onDebug
}: ServerCodePanelProps) {
  return (
    <Card className="w-full h-full flex flex-col shadow-none rounded-none border-none">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <Icons.server className="w-5 h-5" />
            Server
          </CardTitle>
          <div className="flex items-center gap-2">
            {serverConfig.language === 'Node.js Express' && <Icons.nodeJs className="w-6 h-6 text-[#8CC84B]" />}
            {serverConfig.language === 'Python FastAPI' && <Icons.fastApi className="w-6 h-6 text-[#05998b]" />}
            {serverConfig.language === 'Java Spring Boot' && <Icons.spring className="w-6 h-6 text-[#6DB33F]" />}
            <div className="w-[180px]">
              <Select
                value={serverConfig.language}
                onValueChange={onGenerate}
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
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pt-0">
        <Textarea
            placeholder="Your server code will appear here."
            className="font-code text-sm flex-1 resize-none bg-[#0d1117] text-gray-200 rounded-lg shadow-inner"
            value={serverConfig.code}
            onChange={(e) => setServerConfig(prev => ({ ...prev, code: e.target.value }))}
        />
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
