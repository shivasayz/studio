"use client";

import React, { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type User = { id: number; name: string; email: string; [key: string]: any };

type DatabasePanelProps = {
  database: {
    users: User[];
  };
  setDatabase: React.Dispatch<React.SetStateAction<{ users: User[] }>>;
};

export default function DatabasePanel({ database, setDatabase }: DatabasePanelProps) {
  const users = database.users || [];

  const columns = React.useMemo(() => {
    const allKeys = users.reduce<string[]>((keys, user) => {
        Object.keys(user).forEach(key => {
            if (!keys.includes(key)) {
                keys.push(key);
            }
        });
        return keys;
    }, []);

    if (allKeys.length === 0) return ['id', 'name', 'email'];

    // Make sure id is first if it exists
    if (allKeys.includes('id')) {
        return ['id', ...allKeys.filter(k => k !== 'id')];
    }

    return allKeys;
  }, [users]);


  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleAddUser = () => {
    if (!name || !email) return;
    const newId = (users.length > 0 ? Math.max(...users.map(u => u.id)) : 0) + 1;
    setDatabase(prevDb => ({ users: [...prevDb.users, { id: newId, name, email }] }));
    setName('');
    setEmail('');
    setIsAdding(false);
  }

  const handleCancel = () => {
    setIsAdding(false);
    setName('');
    setEmail('');
  }

  return (
    <Card className="w-full h-full flex flex-col shadow-none rounded-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Icons.database className="w-5 h-5" />
          Database
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0 pt-0">
        <div className="flex-grow rounded-lg border">
          <ScrollArea className="h-full">
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow>
                  {columns.map((col) => (
                    <TableHead key={col} className="capitalize">{col}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="hover:bg-muted/40">
                    {columns.map((col) => (
                      <TableCell key={col}>
                        {(user as any)[col] != null ? String((user as any)[col]) : <span className="text-muted-foreground italic">null</span>}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                {users.length === 0 && (
                  <TableRow>
                      <TableCell colSpan={columns.length || 3} className="h-24 text-center text-muted-foreground">
                          No data in table.
                      </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
        <div className="mt-4">
          {!isAdding ? (
            <Button onClick={() => setIsAdding(true)} size="sm">
                <Icons.plus className="mr-2" />
                Add Data
            </Button>
          ) : (
            <div className="p-3 border rounded-lg space-y-3 bg-muted/50">
              <h4 className="font-medium text-center text-sm">Add New Data</h4>
              <div className="flex gap-2 items-center">
                <Input 
                    placeholder="Name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    className="h-9"
                />
                <Input 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-9"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button onClick={handleCancel} size="sm" variant="ghost">Cancel</Button>
                <Button onClick={handleAddUser} size="sm">Save</Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
