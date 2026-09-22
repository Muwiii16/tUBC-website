import Section from "../components/Section";

const tools = [
  {
    name: "MuseScore",
    description:
      "Free, open-source notation software. Import a PDF of your sheet music, then play it back or export the audio (MP3/WAV) to study your part.",
    url: "https://musescore.org",
  },
  {
    name: "Soundslice",
    description:
      "Web-based sheet music viewer with a built-in scanner for PDFs and photos. No installation needed.",
    url: "https://www.soundslice.com",
  },
];

export default function Resources() {
  return (
    <Section id="resources">
      <div className="text-center">
        <h2 className="font-display text-brand-primary text-3xl font-bold">Study Audio</h2>
        <p className="mx-auto mt-2 max-w-xl text-gray-700">
          Turn your sheet music into a practice track. Upload your PDF into one of these free
          tools, then play it back or export the audio to study your part before rehearsal.
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="flex flex-col rounded-xl border border-gray-200 bg-white/70 p-6"
          >
            <h3 className="font-semibold text-gray-800">{tool.name}</h3>
            <p className="mt-2 flex-1 text-sm text-gray-700">{tool.description}</p>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-primary mt-4 inline-block rounded-lg px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Open {tool.name}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-gray-500">
        These are free third-party tools, not run by tUB Chorale — results depend on how clean
        your PDF or scan is.
      </p>
    </Section>
  );
}
