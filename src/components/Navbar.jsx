import useActiveSection from "../hooks/useActiveSection";

const links = [
  { id: "home", label: "Home" },
  { id: "history", label: "History" },
  { id: "achievements", label: "Achievements" },
  { id: "members", label: "Members" },
  { id: "alumni", label: "Alumni" },
  { id: "auditions", label: "Auditions" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
  { id: "resources", label: "Resources" },
];

const sectionIds = links.map((link) => link.id);

export default function Navbar() {
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="bg-brand-dark text-brand-light sticky top-0 z-50 shadow-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold tracking-wide">
          <img
            src="/logo.jpg"
            alt="tUB Chorale logo"
            className="bg-brand-light h-9 w-9 rounded-full object-cover p-0.5"
          />
          tUB Chorale
        </a>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`inline-block rounded px-2 py-1 transition-colors hover:bg-white/10 ${
                  activeId === link.id ? "bg-brand-secondary text-brand-dark font-semibold" : ""
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
