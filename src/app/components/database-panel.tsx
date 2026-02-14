"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";

type DatabasePanelProps = {
  database: object;
};

export default function DatabasePanel({ database }: DatabasePanelProps) {
  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icons.database className="w-6 h-6" />
          <CardTitle>Database</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-60">
          <pre className="text-sm font-code p-4 rounded-md bg-muted/50 whitespace-pre-wrap">
            {JSON.stringify(database, null, 2)}
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
