import PlaceholderBadge from "../components/PlaceholderBadge";
import { members } from "../data/members";

export default function Members() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-6 flex items-center gap-3">
        <h1 className="font-display text-brand-primary text-3xl font-bold">Members</h1>
        <PlaceholderBadge />
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {members.map((m, i) => (
          <div key={i} className="text-center">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gray-200 text-xs text-gray-500">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="h-full w-full rounded-full object-cover" />
              ) : (
                "No photo"
              )}
            </div>
            <p className="mt-2 font-semibold">{m.name}</p>
            <p className="text-sm text-gray-600">{m.voicePart}</p>
            <p className="text-xs text-gray-500">{m.yearProgram}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
