import { useState } from "react";
import AppWindow from "../components/AppWindow";
import GangHubShell from "../components/GangHub/Shell";

type Win = "ganghub";

export default function Desktop() {
  const [wins, setWins] = useState<Win[]>(["ganghub"]); // öppna GH som default
  const open = (w: Win) => setWins((x) => (x.includes(w) ? x : [...x, w]));
  const close = (w: Win) => setWins((x) => x.filter((i) => i !== w));

  const Icon = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="flex w-28 flex-col items-center gap-2 rounded-xl p-3 text-sm text-neutral-200 hover:bg-white/5"
    >
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-black font-extrabold">{label[0]}</div>
      <span className="text-xs">{label}</span>
    </button>
  );

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100">
      {/* skrivbordsikoner */}
      <div className="grid gap-4 p-6 sm:grid-cols-8">
        <Icon label="GangHub" onClick={() => open("ganghub")} />
        {/* Lägg till fler appikoner här (RTG, Yol, Dev Studio) vid behov */}
      </div>

      {/* aktivitetsfält */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-neutral-800 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2">
          <div className="mr-3 rounded-xl bg-white px-3 py-1 text-sm font-semibold text-black">Start</div>
          {wins.map((w) => (
            <div key={w} className="rounded-lg bg-neutral-800 px-3 py-1 text-sm">{w.toUpperCase()}</div>
          ))}
          <div className="ml-auto text-xs text-neutral-400">{new Date().toLocaleTimeString()}</div>
        </div>
      </div>

      {/* fönster */}
      {wins.includes("ganghub") && (
        <AppWindow title="GangHub — Gang Computer" onClose={() => close("ganghub")}>
          <GangHubShell />
        </AppWindow>
      )}
    </div>
  );
}
