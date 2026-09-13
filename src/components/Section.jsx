import Reveal from "./Reveal";

// Every section of the one-page site shares this wrapper so spacing,
// scroll-offset (for the sticky nav), and the entrance animation stay
// consistent — no jarring differences as you scroll from one to the next.
export default function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 ${className}`}>
      <Reveal className="mx-auto max-w-5xl px-4">{children}</Reveal>
    </section>
  );
}
