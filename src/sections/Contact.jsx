import Section from "../components/Section";
import PlaceholderBadge from "../components/PlaceholderBadge";

export default function Contact() {
  return (
    <Section id="contact">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="font-display text-brand-primary text-3xl font-bold">Contact</h2>
        <PlaceholderBadge />
      </div>
      <p className="text-gray-700">
        PLACEHOLDER: official chorale email, Facebook page, and/or Instagram links go here.
      </p>
    </Section>
  );
}
