import TimeLogTab from "@/components/TimeLogTab";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-xl font-bold text-zinc-100">Log My Time</h1>
        <TimeLogTab />
      </div>
    </main>
  );
}
