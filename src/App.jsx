import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import Books from "./sections/Books";
import Resources from "./sections/Resources";
import About from "./sections/About";
import Contact from "./sections/Contact";
import { site } from "./data/site"; // <-- ADD THIS IMPORT

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-serif selection:bg-forest selection:text-parchment">
      <Header />
      <main className="flex-1">
        <Hero />
        <Resources />
        <Books />
        <About />
        <Contact />
      </main>
      <footer className="bg-ink text-parchment/40 py-6 text-center text-xs tracking-wider uppercase">
        {/* This line required the site import */}
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
