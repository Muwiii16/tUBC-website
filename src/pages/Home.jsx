import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="font-display text-brand-primary text-4xl font-bold sm:text-5xl">
        University of Batangas Chorale
      </h1>
      <p className="mt-4 text-lg text-gray-700">
        PLACEHOLDER: a short welcoming tagline about the chorale goes here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/auditions"
          className="bg-brand-primary rounded px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Join Us — Auditions
        </Link>
        <Link
          to="/gallery"
          className="border-brand-primary text-brand-primary rounded border px-6 py-3 font-semibold hover:bg-black/5"
        >
          See our Gallery
        </Link>
      </div>
    </div>
  );
}
