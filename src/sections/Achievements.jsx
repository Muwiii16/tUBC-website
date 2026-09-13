import Section from "../components/Section";
import PlaceholderBadge from "../components/PlaceholderBadge";
import { achievements } from "../data/achievements";

export default function Achievements() {
  return (
    <Section id="achievements">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="font-display text-brand-primary text-3xl font-bold">Achievements</h2>
        <PlaceholderBadge />
      </div>
      <ul className="space-y-3">
        {achievements.map((a, i) => (
          <li key={i} className="rounded border border-gray-200 p-4">
            <p className="text-brand-primary text-sm font-semibold">{a.year}</p>
            <p className="font-semibold">{a.title}</p>
            <p className="text-gray-700">{a.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
