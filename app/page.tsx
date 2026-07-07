import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="flex h-screen items-center justify-center">
        <h1 className="text-6xl font-bold">
          Welcome to SupportAI
        </h1>
      </section>
    </main>
  );
}