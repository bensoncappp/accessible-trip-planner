import { AuthButton } from "@/components/auth/auth-button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <p className="text-sm font-medium tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
        Proof of concept
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        Accessible Trip Planner
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300">
        Plan your whole arrival: the nearest airport, the route in, and
        accessible places to stay and visit nearby.
      </p>
      <AuthButton />
    </main>
  );
}
