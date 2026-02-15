import ApiPlayground from "@/app/components/api-playground";
import Header from "@/app/components/header";

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-1 overflow-hidden p-4 sm:p-6 md:p-8">
        <ApiPlayground />
      </main>
    </div>
  );
}
