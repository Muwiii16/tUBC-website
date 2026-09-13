import AuditionForm from "../components/AuditionForm";
import { auditionSchedule, auditionRequirements } from "../data/auditionConfig";

export default function Auditions() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-brand-primary text-3xl font-bold">
        tUB Chorale Auditions
      </h1>
      <p className="mt-2 text-lg text-gray-700">Attention all singers and music lovers!</p>

      <div className="bg-brand-light mt-6 space-y-4 rounded-lg border border-gray-200 p-6">
        <div>
          <h2 className="font-semibold">What to Prepare</h2>
          <ul className="list-inside list-disc text-gray-700">
            {auditionRequirements.prepare.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Reminders</h2>
          <ul className="list-inside list-disc text-gray-700">
            {auditionRequirements.reminders.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <p>
            <span className="font-semibold">📍 Where:</span> {auditionSchedule.room}
          </p>
          <p>
            <span className="font-semibold">📆 When:</span> {auditionSchedule.days},{" "}
            {auditionSchedule.time}
          </p>
        </div>
      </div>

      <h2 className="font-display text-brand-primary mt-10 text-2xl font-bold">Sign Up</h2>
      <div className="mt-4">
        <AuditionForm />
      </div>
    </div>
  );
}
