import Section from "../components/Section";
import AuditionForm from "../components/AuditionForm";
import { auditionSchedule, auditionRequirements } from "../data/auditionConfig";

function InfoCard({ icon, title, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white/70 p-6">
      <div className="bg-brand-primary/10 mb-3 flex h-10 w-10 items-center justify-center rounded-full text-xl">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <div className="mt-2 text-sm text-gray-700">{children}</div>
    </div>
  );
}

export default function Auditions() {
  return (
    <Section id="auditions">
      <div className="text-center">
        <h2 className="font-display text-brand-primary text-3xl font-bold">
          tUB Chorale Auditions
        </h2>
        <p className="mt-2 text-lg text-gray-700">Attention all singers and music lovers! 🎤🎶</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <InfoCard icon="🎵" title="What to Prepare">
          <ul className="list-inside list-disc space-y-1">
            {auditionRequirements.prepare.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard icon="✅" title="Reminders">
          <ul className="list-inside list-disc space-y-1">
            {auditionRequirements.reminders.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard icon="📍" title="Where & When">
          <p>{auditionSchedule.room}</p>
          <p className="mt-2">
            {auditionSchedule.days}, {auditionSchedule.time}
          </p>
        </InfoCard>
      </div>

      <div className="mt-12">
        <h3 className="font-display text-brand-primary text-center text-2xl font-bold">
          Sign Up
        </h3>
        <p className="mt-1 text-center text-sm text-gray-600">
          Fill out the form below to reserve your slot.
        </p>
        <div className="mx-auto mt-6 max-w-2xl">
          <AuditionForm />
        </div>
      </div>
    </Section>
  );
}
