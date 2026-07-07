import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <Navbar />

      <section className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold">
            Support<span className="text-blue-500">AI</span>
          </h1>

          <p className="mt-6 text-zinc-400">
            AI Customer Support SaaS
          </p>
        </div>
      </section>
    </main>
  );
}