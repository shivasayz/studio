"use client";

import { useState } from "react";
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

type User = { id: number; name: string; email: string };

type DatabasePanelProps = {
  database: {
    users: User[];
  };
  setDatabase: React.Dispatch<React.SetStateAction<{ users: User[] }>>;
};

export default function DatabasePanel({ database, setDatabase }: DatabasePanelProps) {
  const users = database.users || [];
  const columns = users.length > 0 ? Object.keys(users[0]) : ['id', 'name', 'email'];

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
    <Card className="w-full h-full flex flex-col shadow-none border-t-0 rounded-t-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Icons.database className="w-5 h-5" />
          Database
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0">
        <ScrollArea className="flex-grow">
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
                    <TableCell colSpan={columns.length || 3} className="text-center text-muted-foreground">
                        No data in table.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
        <div className="mt-4">
          {!isAdding ? (
            <Button onClick={() => setIsAdding(true)} size="sm" className="w-full">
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
