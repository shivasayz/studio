"use client";

import { useState, useEffect, useTransition } from "react";
import ApiRequestPanel from "./api-request-panel";
import ServerCodePanel from "./server-code-panel";
import DatabasePanel from "./database-panel";
import ResponsePanel from "./response-panel";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { getIntelligentErrorSuggestions } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { IntelligentErrorSuggestionsOutput } from "@/ai/flows/intelligent-error-suggestions-flow";
import AiSuggestionDialog from "./ai-suggestion-dialog";

const staticCodeSnippets = {
  "Node.js Express": {
    GET: `const express = require('express');
const app = express();

// This object represents our playground_db database.
const playground_db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// GET /api/users - Fetches all users from the database.
app.get('/api/users', (req, res) => {
  // Fetches all users from the 'users' table.
  res.json(playground_db.users);
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    POST: `const express = require('express');
const app = express();
app.use(express.json());

// This object represents our playground_db database.
const playground_db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// POST /api/users - Adds a new user to the database.
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  // Save the new user to the 'users' table and return it.
  newUser.id = Date.now(); // A simple way to generate an ID
  res.status(201).json(newUser);
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    PUT: `const express = require('express');
const app = express();
app.use(express.json());

// This object represents our playground_db database.
const playground_db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// PUT /api/users/:id - Updates a user in the database.
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  // Find the user by id in the 'users' table and update them.
  console.log(\`Updating user \${id} with\`, updatedData);
  res.json({ id: parseInt(id), ...updatedData });
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    DELETE: `const express = require('express');
const app = express();

// This object represents our playground_db database.
const playground_db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// DELETE /api/users/:id - Deletes a user from the database.
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  // Find the user by id in the 'users' table and delete them.
  console.log(\`Deleting user \${id}\`);
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
    PATCH: `const express = require('express');
const app = express();
app.use(express.json());

// This object represents our playground_db database.
const playground_db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// PATCH /api/users/:id - Partially updates a user in the database.
app.patch('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const partialData = req.body;
  // Find the user by id and apply the partial update.
  console.log(\`Partially updating user \${id} with\`, partialData);
  res.json({ id: parseInt(id), ...partialData });
});

app.listen(3000, () => console.log('Server running on port 3000'));`
  },
  "Python FastAPI": {
    GET: `from fastapi import FastAPI
from typing import List, Dict, Any

app = FastAPI()

# This dictionary represents our playground_db database.
playground_db = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.get("/api/users")
def get_users() -> List[Dict[str, Any]]:
    # Fetch all users from the 'users' table.
    return playground_db['users']`,
    POST: `from fastapi import FastAPI, status
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class User(BaseModel):
    name: str
    email: str
    id: Optional[int] = None

# This dictionary represents our playground_db database.
playground_db = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.post("/api/users", status_code=status.HTTP_201_CREATED)
def add_user(user: User) -> User:
    # Save the new user to the 'users' table.
    user.id = 3 # simple id
    return user`,
    PUT: `from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class User(BaseModel):
    name: str
    email: str
    id: Optional[int] = None

# This dictionary represents our playground_db database.
playground_db = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.put("/api/users/{user_id}")
def update_user(user_id: int, user: User) -> User:
    # Find and update a user in the 'users' table.
    print(f"Updating user {user_id} with {user.dict()}")
    user.id = user_id
    return user`,
    DELETE: `from fastapi import FastAPI, Response, status

app = FastAPI()

# This dictionary represents our playground_db database.
playground_db = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.delete("/api/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int):
    # Find and delete a user in the 'users' table.
    print(f"Deleting user {user_id}")
    return Response(status_code=status.HTTP_204_NO_CONTENT)`,
    PATCH: `from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional, Dict

app = FastAPI()

class UserPatch(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None

# This dictionary represents our playground_db database.
playground_db = {
    'users': [
        {'id': 1, 'name': 'Alice', 'email': 'alice@example.com'},
        {'id': 2, 'name': 'Bob', 'email': 'bob@example.com'}
    ]
}

@app.patch("/api/users/{user_id}")
def patch_user(user_id: int, updates: UserPatch) -> Dict:
    # Find and partially update a user in the 'users' table.
    print(f"Patching user {user_id} with {updates.dict(exclude_unset=True)}")
    return updates.dict(exclude_unset=True)`
  },
  "Java Spring Boot": {
    GET: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.ArrayList;

@SpringBootApplication
@RestController
public class ApiApplication {

    // This List represents our playground_db 'users' table.
    private List<User> users = new ArrayList<>() {{
        add(new User(1, "Alice", "alice@example.com"));
        add(new User(2, "Bob", "bob@example.com"));
    }};

    public static void main(String[] args) {
        SpringApplication.run(ApiApplication.class, args);
    }

    @GetMapping("/api/users")
    public List<User> getUsers() {
        // Fetch all users from the 'users' table.
        return users;
    }
}

class User {
    public int id;
    public String name;
    public String email;

    public User(int id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}`,
    POST: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.List;
import java.util.ArrayList;


@SpringBootApplication
@RestController
public class ApiApplication {
    // This List represents our playground_db 'users' table.
    private List<User> users = new ArrayList<>() {{
        add(new User(1, "Alice", "alice@example.com"));
        add(new User(2, "Bob", "bob@example.com"));
    }};

    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PostMapping("/api/users")
    @ResponseStatus(HttpStatus.CREATED)
    public User addUser(@RequestBody User newUser) {
        // Save to the 'users' table in playground_db and return the new user.
        newUser.id = 3; // simple id
        return newUser;
    }
}

class User {
    public int id;
    public String name;
    public String email;
    // Default constructor for JSON deserialization
    public User() {}
    public User(int id, String name, String email) { this.id = id; this.name = name; this.email = email; }
}`,
    PUT: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.ArrayList;

@SpringBootApplication
@RestController
public class ApiApplication {
    // This List represents our playground_db 'users' table.
    private List<User> users = new ArrayList<>() {{
        add(new User(1, "Alice", "alice@example.com"));
        add(new User(2, "Bob", "bob@example.com"));
    }};

    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PutMapping("/api/users/{id}")
    public User updateUser(@PathVariable int id, @RequestBody User userData) {
        // Find a user by ID in the 'users' table and update them.
        System.out.println("Updating user " + id + " with: " + userData.name);
        userData.id = id;
        return userData;
    }
}

class User {
    public int id;
    public String name;
    public String email;
    public User() {}
    public User(int id, String name, String email) { this.id = id; this.name = name; this.email = email; }
}`,
    DELETE: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.ArrayList;

@SpringBootApplication
@RestController
public class ApiApplication {
    // This List represents our playground_db 'users' table.
    private List<User> users = new ArrayList<>() {{
        add(new User(1, "Alice", "alice@example.com"));
        add(new User(2, "Bob", "bob@example.com"));
    }};
    
    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @DeleteMapping("/api/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable int id) {
        // Find a user by ID in the 'users' table and delete them.
        System.out.println("Deleting user " + id);
        return ResponseEntity.noContent().build();
    }
}
`,
    PATCH: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.ArrayList;

@SpringBootApplication
@RestController
public class ApiApplication {
    // This List represents our playground_db 'users' table.
    private List<User> users = new ArrayList<>() {{
        add(new User(1, "Alice", "alice@example.com"));
        add(new User(2, "Bob", "bob@example.com"));
    }};

    public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

    @PatchMapping("/api/users/{id}")
    public java.util.Map<String, Object> patchUser(@PathVariable int id, @RequestBody java.util.Map<String, Object> updates) {
        // Find a user by ID and apply the updates.
        System.out.println("Patching user " + id + " with " + updates);
        return updates;
    }
}
`
  }
};


const defaultDatabase = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

const defaultRequest = {
  method: "GET",
  url: "/api/users",
  headers: [{ key: "Authorization", value: "Bearer YOUR_JWT_TOKEN" }],
  body: JSON.stringify({ name: "Charlie", email: "charlie@example.com" }, null, 2),
};

const defaultServer = {
    language: "Node.js Express",
    code: staticCodeSnippets["Node.js Express"].GET,
}

export default function ApiPlayground() {
  const [requestConfig, setRequestConfig] = useState(defaultRequest);
  const [serverConfig, setServerConfig] = useState(defaultServer);
  const [database, setDatabase] = useState(defaultDatabase);
  const [response, setResponse] = useState({ status: 0, statusText: "", headers: {}, body: "" });
  const [isSending, setIsSending] = useState(false);
  const [isDebugging, startDebuggingTransition] = useTransition();
  const [aiSuggestions, setAiSuggestions] = useState<IntelligentErrorSuggestionsOutput | null>(null);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [panelGroupKey, setPanelGroupKey] = useState(Date.now());


  const { toast } = useToast();

  const handleGenerateCode = (language: string) => {
    const method = requestConfig.method as keyof typeof staticCodeSnippets['Node.js Express'];
    const lang = language as keyof typeof staticCodeSnippets;
    const code = staticCodeSnippets[lang][method];
    setServerConfig({ language, code });
  };

  useEffect(() => {
    handleGenerateCode(serverConfig.language);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestConfig.method]);

  const handleSendRequest = () => {
    setIsSending(true);
    setResponse({ status: 0, statusText: "", headers: {}, body: "" });

    setTimeout(() => {
      try {
        if (requestConfig.url === "/api/users") {
          switch (requestConfig.method) {
            case "GET":
              setResponse({
                status: 200,
                statusText: "OK",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(database.users, null, 2),
              });
              break;
            case "POST":
              const newUser = JSON.parse(requestConfig.body);
              const newId = (database.users.length > 0 ? Math.max(...database.users.map(u => u.id)) : 0) + 1;
              const userWithId = { id: newId, ...newUser };
              setDatabase(prevDb => ({ ...prevDb, users: [...prevDb.users, userWithId] }));
              setResponse({
                status: 201, statusText: "Created", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userWithId, null, 2),
              });
              break;
            default:
              throw new Error(`Method ${requestConfig.method} not allowed on ${requestConfig.url}`);
          }
        } else if (requestConfig.url.startsWith('/api/users/')) {
            const idMatch = requestConfig.url.match(/\/api\/users\/(\d+)/);
            if (!idMatch) {
              throw new Error(`Invalid URL format: ${requestConfig.url}`);
            }
            const userId = parseInt(idMatch[1], 10);
            const userIndex = database.users.findIndex(u => u.id === userId);
            
            if (userIndex === -1) {
                throw new Error(`User with ID ${userId} not found.`);
            }

            switch(requestConfig.method) {
                case "PUT":
                    const updatedUserPayload = JSON.parse(requestConfig.body);
                    const usersToUpdate = [...database.users];
                    usersToUpdate[userIndex] = { ...usersToUpdate[userIndex], ...updatedUserPayload, id: userId };
                    setDatabase({ users: usersToUpdate });
                    setResponse({
                        status: 200, statusText: "OK", headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(usersToUpdate[userIndex], null, 2),
                    });
                    break;
                case "DELETE":
                    const usersToDelete = database.users.filter(u => u.id !== userId);
                    setDatabase({ users: usersToDelete });
                    setResponse({ status: 204, statusText: "No Content", headers: {}, body: "" });
                    break;
                case "PATCH":
                    const patchPayload = JSON.parse(requestConfig.body);
                    const usersToPatch = [...database.users];
                    usersToPatch[userIndex] = { ...usersToPatch[userIndex], ...patchPayload };
                    setDatabase({ users: usersToPatch });
                    setResponse({
                        status: 200, statusText: "OK", headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(usersToPatch[userIndex], null, 2),
                    });
                    break;
                default:
                    throw new Error(`Method ${requestConfig.method} not allowed on ${requestConfig.url}`);
            }
        } else {
            throw new Error(`Endpoint ${requestConfig.url} not found`);
        }
      } catch (error: any) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        setResponse({
          status: error.message.includes('not found') ? 404 : 400,
          statusText: error.message.includes('not found') ? 'Not Found' : 'Bad Request',
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: errorMessage }, null, 2),
        });
        toast({
            variant: "destructive",
            title: "Request Failed",
            description: errorMessage,
        });
      } finally {
        setIsSending(false);
      }
    }, 1000);
  };
  
  const handleDebug = () => {
    startDebuggingTransition(async () => {
        try {
            const result = await getIntelligentErrorSuggestions({
                serverCode: {
                    language: serverConfig.language,
                    code: serverConfig.code,
                },
                requestConfig: {
                    method: requestConfig.method as 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
                    url: `http://localhost:3000${requestConfig.url}`,
                    headers: JSON.stringify(Object.fromEntries(requestConfig.headers.map(h => [h.key, h.value]))),
                    payload: ['POST', 'PUT', 'PATCH'].includes(requestConfig.method) ? requestConfig.body : undefined,
                },
                errorMessage: response.status >= 400 ? response.body : undefined,
                contextDescription: "I am a beginner developer trying to understand how an API request works and how it affects the server-side code and database."
            });
            setAiSuggestions(result);
            setIsSuggestionOpen(true);
        } catch (error) {
            console.error("Error getting suggestions:", error);
            toast({
                variant: "destructive",
                title: "Error Getting Suggestions",
                description: "Could not get AI suggestions. Please try again.",
            });
        }
    });
  }

  const handleReset = () => {
    setRequestConfig(defaultRequest);
    setDatabase(defaultDatabase);
    setServerConfig(defaultServer);
    setResponse({ status: 0, statusText: "", headers: {}, body: "" });
    setPanelGroupKey(Date.now());
    toast({
        title: "Playground Reset",
        description: "The playground has been reset to its initial state.",
    });
  }

  const handleResetLayout = () => {
    setPanelGroupKey(Date.now());
    toast({
        title: "Layout Reset",
        description: "The panel layout has been reset to default.",
    });
  }

  return (
    <div className="h-full">
      <ResizablePanelGroup direction="horizontal" className="h-full w-full" key={panelGroupKey}>
        <ResizablePanel defaultSize={35} minSize={25}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={55} minSize={30}>
              <ApiRequestPanel
                key={requestConfig.method}
                requestConfig={requestConfig}
                setRequestConfig={setRequestConfig}
                isSending={isSending}
                onSend={handleSendRequest}
                onReset={handleReset}
                onResetLayout={handleResetLayout}
              />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={45} minSize={20}>
              <ResponsePanel response={response} isSending={isSending} />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={65} minSize={30}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={50} minSize={30}>
              <ServerCodePanel
                serverConfig={serverConfig}
                setServerConfig={setServerConfig}
                onGenerate={handleGenerateCode}
                isDebugging={isDebugging}
                onDebug={handleDebug}
              />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
              <DatabasePanel
                database={database}
                setDatabase={setDatabase}
              />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
      {aiSuggestions && (
        <AiSuggestionDialog
          open={isSuggestionOpen}
          onOpenChange={setIsSuggestionOpen}
          suggestions={aiSuggestions}
        />
      )}
    </div>
  );
}
