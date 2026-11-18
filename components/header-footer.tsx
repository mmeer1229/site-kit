import { Logo } from "./logo";
import { Scramble } from "./fx";
import { site } from "../config/site";

// Name, nav and footer links come from src/config/site.ts; the mark from ./logo.
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ash-900/75 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5 text-brand">
          <Logo className="size-7" />
          <span className="font-mono text-sm font-semibold tracking-[0.3em] text-mist-50">{site.name}</span>
        </a>
        <nav aria-label="Primary" className="flex gap-5 font-mono text-xs tracking-widest uppercase sm:gap-8">
          {site.nav.map(([label, href]) => (
            <a key={href} href={href} className="text-mist-300 transition-colors hover:text-mist-50">
              <Scramble text={label} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ash-300 bg-mist-100">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3 text-brand">
          <Logo className="size-9" />
          <p className="font-mono text-xs tracking-widest text-ash-700 uppercase">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        <ul className="flex gap-6 font-mono text-xs tracking-widest text-ash-700 uppercase">
          {site.footerLinks.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="hover:text-brand">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
