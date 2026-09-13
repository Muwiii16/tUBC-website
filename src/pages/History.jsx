import PlaceholderBadge from "../components/PlaceholderBadge";
import { historyContent } from "../data/history";

export default function History() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-4 flex items-center gap-3">
        <h1 className="font-display text-brand-primary text-3xl font-bold">History</h1>
        <PlaceholderBadge />
      </div>
      <p className="text-gray-700">{historyContent.summary}</p>

      <h2 className="mt-8 text-xl font-semibold">Milestones</h2>
      <ul className="mt-3 space-y-2">
        {historyContent.milestones.map((m, i) => (
          <li key={i} className="rounded border border-gray-200 p-3">
            <span className="text-brand-primary font-semibold">{m.year}</span> — {m.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
