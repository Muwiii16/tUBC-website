import Section from "../components/Section";

export default function Home() {
  return (
    <Section id="home" className="pt-24 text-center">
      <img
        src="/logo.jpg"
        alt="tUB Chorale logo"
        className="bg-brand-light mx-auto h-32 w-32 rounded-full object-cover p-1 shadow-lg sm:h-40 sm:w-40"
      />
      <h1 className="font-display text-brand-primary mt-6 text-4xl font-bold sm:text-5xl">
        University of Batangas Chorale
      </h1>
      <p className="mt-4 text-lg text-gray-700">
        PLACEHOLDER: a short welcoming tagline about the chorale goes here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="#auditions"
          className="bg-brand-primary rounded px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Join Us — Auditions
        </a>
        <a
          href="#gallery"
          className="border-brand-primary text-brand-primary rounded border px-6 py-3 font-semibold hover:bg-black/5"
        >
          See our Gallery
        </a>
      </div>
    </Section>
  );
}
