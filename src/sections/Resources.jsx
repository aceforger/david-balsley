import { site } from "../data/site";

export default function Resources() {
  return (
    <section
      id="resources"
      className="py-24 bg-parchment scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Intro Section with Center-Top Image */}
        <div className="flex flex-col items-center mb-24 reveal">
          <div className="w-full max-w-4xl relative mb-12 group">
            <div className="absolute inset-0 border-2 border-brass/40 translate-x-2 translate-y-2 rounded-lg transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3" />
            <div className="relative overflow-hidden rounded-lg shadow-2xl border-4 border-white bg-parchment-dark">
              <img
                src="/images/scripture-bg.webp"
                alt="Open Bible"
                className="w-full h-64 md:h-80 object-cover object-center sepia-[20%] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-forest/10 mix-blend-multiply pointer-events-none" />
            </div>
          </div>

          <div className="text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl text-ink mb-6 font-display">
              Studies in Scripture
            </h2>
            <div className="w-16 h-[2px] bg-brass mx-auto mb-8" />
            <p className="text-lg text-ink-light text-left md:text-justify leading-relaxed font-serif">
              {site.resources.intro}
            </p>
          </div>
        </div>

        {/* Categories Loop */}
        <div className="space-y-20">
          {site.resources.sections.map((section, idx) => (
            <div key={idx} className="reveal">
              {/* Section Title (e.g. Old Testament) */}
              <h3 className="text-3xl font-display text-forest mb-8 border-b border-border/60 pb-3 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center text-forest text-sm">
                  {idx + 1}
                </span>
                {section.title}
              </h3>

              {/* Categories inside the section */}
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
                {section.categories.map((cat, catIdx) => (
                  <div key={catIdx}>
                    {/* Category Title (e.g. The Law) */}
                    <h4 className="text-sm font-bold text-brass mb-5 uppercase tracking-widest flex items-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        />
                      </svg>
                      {cat.title}
                    </h4>

                    {/* Interactive Links */}
                    <div className="space-y-3">
                      {cat.links.map((link, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between bg-white border border-border/80 p-4 rounded-lg shadow-sm hover:shadow-md hover:border-forest/40 hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <div className="flex items-center gap-4">
                            {/* PDF Icon */}
                            <div className="w-10 h-10 rounded bg-[#f5e6e6] text-crimson flex items-center justify-center shrink-0 group-hover:bg-crimson group-hover:text-white transition-colors duration-300">
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                            </div>
                            {/* Title */}
                            <span className="font-serif font-semibold text-ink group-hover:text-forest transition-colors">
                              {link.name}
                            </span>
                          </div>

                          {/* Action Icon */}
                          <div className="text-border group-hover:text-forest transition-colors pr-2">
                            <svg
                              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                              />
                            </svg>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
