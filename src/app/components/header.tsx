import { Icons } from "@/app/components/icons";

export default function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 md:px-8 border-b bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex items-center gap-4">
        <Icons.logo className="h-9 w-9 text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">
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
