import { useEffect, useState } from "react";
import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;

  // Get the exact height of the header
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;

  // Calculate exact position
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;

  // Scroll without CSS interference
  window.scrollTo({ top: y, behavior: "smooth" });
}

function Logo() {
  return (
    <div className="relative w-10 h-10 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
      {/* Green outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-forest/40" />
      {/* Inner faint ring */}
      <div className="absolute inset-1 rounded-full border border-forest/10" />
      {/* Initials */}
      <span className="relative font-display text-lg text-forest tracking-tighter">
        DB
      </span>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-shadow duration-300 border-b py-4 ${
        scrolled
          ? "bg-[#fcfbf7] border-border/80 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          : "bg-[#fcfbf7] border-border/50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => scrollToId(e, "home")}
          className="flex items-center gap-4 group"
        >
          <Logo />
          <div className="flex flex-col">
            <span className="font-display text-xl md:text-2xl text-forest tracking-tight leading-none group-hover:text-crimson transition-colors">
              {site.name}
            </span>
            <span className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-ink-light/70 mt-1">
              Pastor & Author
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Home", id: "home" },
            { label: "Free Resources", id: "resources" },
            { label: "The Books", id: "books" },

            { label: "About", id: "about" },
            { label: "Contact", id: "contact" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToId(e, item.id)}
              className="group relative text-sm font-semibold tracking-wide text-ink-light hover:text-forest transition-colors py-2"
            >
              {item.label}
              {/* Brass animated underline */}
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-brass scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        <button className="md:hidden text-forest focus:outline-none hover:text-crimson transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
