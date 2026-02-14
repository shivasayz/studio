import ApiPlayground from "@/app/components/api-playground";
import Header from "@/app/components/header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <ApiPlayground />
      </main>
    </div>
  );
}
