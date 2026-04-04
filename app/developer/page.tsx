export default function DeveloperHomePage() {
  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Ringkasan operasional</h1>
      <p className="mt-2 text-zinc-600">
        Satu sumber kebenaran untuk proyek, tower, lantai, dan unit — sinkron ke Jackton App tanpa
        listing ganda.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Listing live", value: "—", hint: "Butuh API" },
          { label: "Lead minggu ini", value: "—", hint: "Butuh API" },
          { label: "Dedupe alerts", value: "0", hint: "Konflik identity key" },
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">{card.label}</p>
            <p className="mt-1 text-2xl font-semibold text-zinc-900">{card.value}</p>
            <p className="mt-1 text-xs text-zinc-400">{card.hint}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
