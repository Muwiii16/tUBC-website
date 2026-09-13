import Section from "../components/Section";
import PlaceholderBadge from "../components/PlaceholderBadge";
import { alumni } from "../data/alumni";

export default function Alumni() {
  return (
    <Section id="alumni">
      <div className="mb-6 flex items-center gap-3">
        <h2 className="font-display text-brand-primary text-3xl font-bold">Alumni</h2>
        <PlaceholderBadge />
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {alumni.map((a, i) => (
          <div key={i} className="text-center">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gray-200 text-xs text-gray-500">
              {a.photo ? (
                <img src={a.photo} alt={a.name} className="h-full w-full rounded-full object-cover" />
              ) : (
                "No photo"
              )}
            </div>
            <p className="mt-2 font-semibold">{a.name}</p>
            <p className="text-sm text-gray-600">{a.batch}</p>
            <p className="text-xs text-gray-500">{a.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
