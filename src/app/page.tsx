import ApiPlayground from "@/app/components/api-playground";
import Header from "@/app/components/header";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <main className="flex-1 overflow-hidden">
        <ApiPlayground />
      </main>
    </div>
  );
}
