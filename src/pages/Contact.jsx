import PlaceholderBadge from "../components/PlaceholderBadge";

export default function Contact() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-4 flex items-center gap-3">
        <h1 className="font-display text-brand-primary text-3xl font-bold">Contact</h1>
        <PlaceholderBadge />
      </div>
      <p className="text-gray-700">PLACEHOLDER: official chorale email, Facebook page, and/or Instagram links go here.</p>
    </div>
  );
}
