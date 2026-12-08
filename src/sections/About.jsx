import { site } from "../data/site";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-parchment text-ink relative overflow-hidden scroll-mt-24"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brass/10 blur-[80px] rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid lg:grid-cols-[1fr_350px] gap-16 md:gap-24 items-center">
        {/* Text Content */}
        <div className="reveal order-2 lg:order-1 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl mb-6 font-display text-forest">
            About the Author
          </h2>
          <div className="w-16 h-[2px] bg-brass mx-auto lg:mx-0 mb-10" />

          <div className="text-lg md:text-xl text-ink-light leading-loose space-y-6 font-serif">
            <p>{site.bio.intro}</p>
            <p>{site.bio.middle}</p>
            <p>{site.bio.end}</p>
          </div>
        </div>

        {/* Author Profile Frame */}
        <div className="reveal order-1 lg:order-2 flex justify-center">
          <div className="relative group">
            {/* Outer Frame */}
            <div className="w-64 h-80 md:w-72 md:h-96 bg-parchment-dark rounded-t-full border-[6px] border-brass shadow-2xl flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:-translate-y-2">
              {/* Inner Border */}
              <div className="absolute inset-3 rounded-t-full border border-forest/20 z-20 pointer-events-none" />

              {/* Image */}
              <img
                src="/images/david.2.png"
                alt="David Balsley"
                className="absolute inset-0 w-full h-full object-cover object-top rounded-t-full z-10 transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle Texture Overlay (on top of image) */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-20 mix-blend-multiply z-20 pointer-events-none rounded-t-full" />
            </div>

            {/* Decorative Seal / Ribbon */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-brass text-forest w-14 h-14 rounded-full flex items-center justify-center shadow-xl border-4 border-parchment z-30 group-hover:rotate-12 transition-transform duration-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
