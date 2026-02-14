import { Icons } from "@/app/components/icons";

export default function Header() {
  return (
    <header className="p-4 sm:p-6 border-b">
      <div className="container mx-auto flex items-center gap-4">
        <Icons.logo className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold font-headline text-primary">
            API Playground
          </h1>
          <p className="text-sm text-muted-foreground">
            A beginner-friendly way to understand backend development and APIs in a practical, visual way.
          </p>
        </div>
      </div>
    </header>
  );
}
