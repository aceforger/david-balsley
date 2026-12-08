import { site } from "../data/site";

function Stars({ count }) {
  return (
    <div className="flex gap-1 text-brass mb-3">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`w-4 h-4 ${n <= count ? "fill-current" : "text-gray-300 fill-current opacity-30"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Highly Visible Thematic SVGs
const ThemeGraphic = ({ color }) => {
  if (color === "crimson") {
    // Proverbs: Glowing Cross
    return (
      <svg
        className="absolute top-10 right-10 w-72 h-72 text-crimson opacity-[0.08] pointer-events-none group-hover:scale-110 group-hover:opacity-[0.12] transition-all duration-700"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M40 10 H60 V40 H90 V60 H60 V90 H40 V60 H10 V40 H40 Z" />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    );
  }
  if (color === "forest") {
    // Ecclesiastes: Interlocking Puzzles
    return (
      <svg
        className="absolute top-10 right-10 w-72 h-72 text-forest opacity-[0.08] pointer-events-none group-hover:scale-110 group-hover:opacity-[0.12] transition-all duration-700"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M20 20 H45 V35 C45 35 55 35 55 45 C55 55 45 55 45 55 V80 H20 V55 C20 55 10 55 10 45 C10 35 20 35 20 35 V20 Z" />
        <path
          d="M60 20 H80 V45 C80 45 90 45 90 55 C90 65 80 65 80 65 V80 H55 V65 C55 65 65 65 65 55 C65 45 55 45 55 45 V20 Z"
          opacity="0.6"
        />
      </svg>
    );
  }
  // Song of Solomon: Crown & Angelic Rays
  return (
    <svg
      className="absolute top-10 right-10 w-72 h-72 text-brass opacity-[0.1] pointer-events-none group-hover:scale-110 group-hover:opacity-[0.15] transition-all duration-700"
      viewBox="0 0 100 100"
      fill="currentColor"
    >
      {/* Rays */}
      <path
        d="M50 0 L53 20 L47 20 Z M50 100 L53 80 L47 80 Z M0 50 L20 53 L20 47 Z M100 50 L80 53 L80 47 Z M15 15 L30 28 L28 30 Z M85 85 L70 72 L72 70 Z M15 85 L28 70 L30 72 Z M85 15 L72 30 L70 28 Z"
        opacity="0.5"
      />
      {/* Crown */}
      <path d="M25 70 L75 70 L85 40 L65 50 L50 30 L35 50 L15 40 Z" />
      <circle cx="50" cy="65" r="4" fill="#fcfbf7" />
    </svg>
  );
};

export default function Books() {
  return (
    <section
      id="books"
      className="py-24 bg-parchment-dark border-y border-border scroll-mt-24 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 reveal">
          <p className="text-brass font-bold tracking-[0.3em] uppercase text-sm mb-2">
            The Commentaries
          </p>
          <h2 className="text-4xl md:text-5xl text-ink mb-4">
            Pastoral Expositions
          </h2>
          <div className="w-24 h-[1px] bg-ink/20 mx-auto" />
        </div>

        <div className="space-y-32">
          {site.books.map((book, index) => {
            const isEven = index % 2 === 0;

            // Dynamic Styling based on book
            const accentColor =
              book.color === "crimson"
                ? "text-crimson"
                : book.color === "forest"
                  ? "text-forest"
                  : "text-brass";
            const btnColor =
              book.color === "crimson"
                ? "bg-crimson hover:bg-[#8a3333]"
                : book.color === "forest"
                  ? "bg-forest hover:bg-[#22382c]"
                  : "bg-brass hover:bg-[#a38655]";
            const glowColor =
              book.color === "crimson"
                ? "bg-crimson/20"
                : book.color === "forest"
                  ? "bg-forest/20"
                  : "bg-brass/20";

            return (
              <div
                key={book.id}
                className={`relative flex flex-col md:flex-row gap-12 md:gap-24 items-center ${isEven ? "" : "md:flex-row-reverse"} reveal group p-8 md:p-12 bg-parchment rounded-xl shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500`}
              >
                {/* Decorative Theme Graphic (Absolute inside the card) */}
                <ThemeGraphic color={book.color} />

                {/* Cover with 3D Float and Glow */}
                <div className="w-56 md:w-72 shrink-0 relative perspective-1000 z-10">
                  {/* Ambient background glow */}
                  <div
                    className={`absolute inset-0 ${glowColor} blur-3xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-700`}
                  />

                  {/* Book Cover */}
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-auto object-contain relative z-10 shadow-[20px_20px_40px_rgba(0,0,0,0.2)] border border-black/10 transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-[-2deg]"
                  />
                </div>

                {/* Text Content */}
                <div className="flex-1 relative z-10">
                  <p
                    className={`text-sm font-bold tracking-[0.2em] uppercase mb-2 ${accentColor}`}
                  >
                    Volume {index + 1}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-display text-ink mb-2">
                    {book.title}
                  </h3>
                  <p className="font-serif italic text-lg text-ink-light mb-6">
                    {book.subtitle}
                  </p>

                  <div className="space-y-4 text-ink-light mb-8 text-lg">
                    <p className="font-medium text-ink">{book.blurb}</p>
                    <p>{book.extendedBlurb}</p>
                  </div>

                  {/* Reviews */}
                  {book.reviews && book.reviews.length > 0 && (
                    <div className="bg-parchment-dark p-6 border border-border/60 mb-8 shadow-sm rounded-sm">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-ink mb-4 border-b border-border pb-2">
                        Reader Reviews
                      </h4>
                      <div className="space-y-4">
                        {book.reviews.map((rev, i) => (
                          <div key={i}>
                            <Stars count={5} />
                            <p className="italic text-ink-light text-sm mb-2">
                              "{rev.text}"
                            </p>
                            <p
                              className={`text-xs font-bold uppercase tracking-wider ${accentColor}`}
                            >
                              — {rev.reviewer}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Buy Button */}
                  {book.buyLink ? (
                    <a
                      href={book.buyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block text-parchment px-8 py-3 text-sm font-bold tracking-widest uppercase transition-colors shadow-md ${btnColor}`}
                    >
                      Buy the Book
                    </a>
                  ) : (
                    <span className="inline-block border-2 border-dashed border-ink/20 text-ink/50 px-8 py-3 text-sm font-bold tracking-widest uppercase">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
