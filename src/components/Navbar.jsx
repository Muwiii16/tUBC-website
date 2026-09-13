import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/history", label: "History" },
  { to: "/achievements", label: "Achievements" },
  { to: "/members", label: "Members" },
  { to: "/alumni", label: "Alumni" },
  { to: "/auditions", label: "Auditions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="bg-brand-dark text-brand-light sticky top-0 z-50 shadow-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <NavLink to="/" className="font-display text-lg font-bold tracking-wide">
          tUB Chorale
        </NavLink>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded px-2 py-1 transition-colors hover:bg-white/10 ${
                    isActive ? "bg-brand-secondary text-brand-dark font-semibold" : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
