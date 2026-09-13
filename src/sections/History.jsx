import Section from "../components/Section";
import PlaceholderBadge from "../components/PlaceholderBadge";
import { historyContent } from "../data/history";

export default function History() {
  return (
    <Section id="history">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="font-display text-brand-primary text-3xl font-bold">History</h2>
        <PlaceholderBadge />
      </div>
      <p className="text-gray-700">{historyContent.summary}</p>

      <h3 className="mt-8 text-xl font-semibold">Milestones</h3>
      <ul className="mt-3 space-y-2">
        {historyContent.milestones.map((m, i) => (
          <li key={i} className="rounded border border-gray-200 p-3">
            <span className="text-brand-primary font-semibold">{m.year}</span> — {m.text}
          </li>
        ))}
      </ul>
    </Section>
  );
}
