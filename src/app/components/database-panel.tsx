"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "./icons";

type DatabasePanelProps = {
  database: {
    users: { id: number; name: string; email: string }[];
  };
};

export default function DatabasePanel({ database }: DatabasePanelProps) {
  const users = database.users || [];
  const columns = users.length > 0 ? Object.keys(users[0]) : [];

  return (
    <Card className="w-full shadow-lg h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icons.database className="w-6 h-6" />
          <CardTitle>Database</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-full">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col} className="capitalize">{col}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  {columns.map((col) => (
                    <TableCell key={col}>
                      {user[col as keyof typeof user]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              {users.length === 0 && (
                <TableRow>
                    <TableCell colSpan={columns.length || 1} className="text-center text-muted-foreground">
                        No data in table.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
