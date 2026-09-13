import Section from "../components/Section";
import AuditionForm from "../components/AuditionForm";
import { auditionSchedule, auditionRequirements } from "../data/auditionConfig";

export default function Auditions() {
  return (
    <Section id="auditions">
      <h2 className="font-display text-brand-primary text-3xl font-bold">
        tUB Chorale Auditions
      </h2>
      <p className="mt-2 text-lg text-gray-700">Attention all singers and music lovers!</p>

      <div className="mt-6 space-y-4 rounded-lg border border-gray-200 bg-white/60 p-6">
        <div>
          <h3 className="font-semibold">What to Prepare</h3>
          <ul className="list-inside list-disc text-gray-700">
            {auditionRequirements.prepare.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Reminders</h3>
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

      <h3 className="font-display text-brand-primary mt-10 text-2xl font-bold">Sign Up</h3>
      <div className="mt-4">
        <AuditionForm />
      </div>
    </Section>
  );
}
