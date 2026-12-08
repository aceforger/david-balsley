import { site } from "../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-parchment-dark min-h-screen flex flex-col justify-between relative overflow-hidden pt-24 scroll-mt-24"
    >
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply pointer-events-none" />

      {/* Decorative Forest Glows */}
      <div className="absolute top-0 left-0 w-[40vw] h-[40vw] bg-forest/5 blur-[100px] rounded-full -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-crimson/5 blur-[100px] rounded-full translate-y-1/3 translate-x-1/3 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 flex-1 flex flex-col justify-center items-center text-center reveal">
        {/* Vintage Seal */}
        <div className="w-20 h-20 mb-8 relative flex items-center justify-center group">
          <div className="absolute inset-0 border-2 border-brass/40 rounded-full animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-2 border border-forest/20 rounded-full" />
          <span className="font-display text-2xl text-forest">DB</span>
        </div>

        <h2 className="text-4xl md:text-6xl text-forest mb-6 font-display tracking-tight">
          Get in Touch
        </h2>

        <div className="w-16 h-[2px] bg-brass mx-auto mb-8" />

        <p className="text-lg md:text-xl text-ink-light mb-12 max-w-xl mx-auto font-serif leading-relaxed italic">
          "David welcomes questions, discussions on Scripture, and
          correspondence from readers, students, and fellow pastors."
        </p>

        {/* Contact Card */}
        <div className="bg-white/60 backdrop-blur-md border border-border/80 p-8 md:p-12 rounded-lg shadow-2xl w-full max-w-lg relative group transition-all duration-500 hover:bg-white">
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-brass/60 rounded-tl transition-all duration-300 group-hover:w-8 group-hover:h-8" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-brass/60 rounded-tr transition-all duration-300 group-hover:w-8 group-hover:h-8" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-brass/60 rounded-bl transition-all duration-300 group-hover:w-8 group-hover:h-8" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-brass/60 rounded-br transition-all duration-300 group-hover:w-8 group-hover:h-8" />

          <a
            href={`mailto:${site.email}`}
            className="flex flex-col md:flex-row items-center justify-center gap-4 text-forest hover:text-crimson transition-colors duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-forest text-parchment flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-crimson transition-all duration-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="font-serif text-xl md:text-2xl tracking-wide font-semibold">
              {site.email}
            </span>
          </a>

          <div className="mt-8 pt-8 border-t border-border flex items-center justify-center gap-3 text-ink-light/80 text-sm tracking-widest uppercase">
            <svg
              className="w-4 h-4 text-brass"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Brea, California
          </div>
        </div>
      </div>
    </section>
  );
}
