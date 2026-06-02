import { PlayerStatus } from "@/components/ui/player-status";

export default function Home() {
  return (
    // Background diubah jadi biru dongker sangat gelap biar efek esnya kelihatan
    <main className="flex min-h-screen items-center justify-center p-4 bg-slate-950">
      <PlayerStatus />
    </main>
  );
}