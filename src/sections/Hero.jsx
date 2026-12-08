import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function Hero() {
  const featuredBook = site.books[0];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20  overflow-hidden bg-parchment"
    >
      {/* Background Image Wrapper - Traps the image perfectly */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/images/hero-bg.png)" }}
        />
        {/* <div className="absolute inset-0 bg-gradient-to-r from-parchment via-parchment/90 to-parchment/20 lg:to-transparent"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply" /> */}
      </div>

      <div className="max-w-6xl w-full mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Text Content */}
        <div className="reveal mt-12 md:mt-0 bg-parchment/60 md:bg-transparent p-6 md:p-0 rounded-2xl backdrop-blur-sm md:backdrop-blur-none">
          <p className="text-crimson font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-crimson inline-block"></span>
            Pastoral Expositions
          </p>
          <h1 className="text-5xl md:text-7xl leading-[1.1] mb-6 text-ink">
            David Balsley
          </h1>
          <p className="text-xl md:text-2xl italic text-ink-light mb-10 max-w-md leading-relaxed font-serif">
            "Because the book focuses largely on the wisdom and understanding,
            which find their origin in the fear of the Lord, it is among the
            most life-enriching books ever written."
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#books"
              onClick={(e) => scrollToId(e, "books")}
              className="inline-block bg-forest text-parchment px-8 py-3.5 text-sm font-bold tracking-widest uppercase hover:bg-forest/90 transition-colors shadow-lg shadow-forest/20"
            >
              Explore the Books
            </a>
            <a
              href="#resources"
              onClick={(e) => scrollToId(e, "resources")}
              className="inline-block border border-ink/20 text-ink bg-parchment/50 backdrop-blur-sm px-8 py-3.5 text-sm font-bold tracking-widest uppercase hover:bg-parchment-dark transition-colors"
            >
              Free Study Guides
            </a>
          </div>
        </div>

        {/* Framed Book Presentation */}
        <div className="reveal flex justify-center md:justify-end relative">
          <div className="absolute inset-0 bg-parchment-dark rounded-sm translate-x-4 translate-y-4 shadow-xl border border-border" />
          {/* <img
            src={featuredBook.cover}
            alt={featuredBook.title}
            className="book-3d w-64 md:w-[22rem] lg:w-[26rem] h-auto object-contain relative z-10 border border-border/50 bg-white"
          /> */}
        </div>
      </div>
    </section>
  );
}
