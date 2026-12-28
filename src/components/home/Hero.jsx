import { ArrowRight } from "lucide-react";
import heroBackground from "../../assets/images/hero-background.webp";

const Hero = () => {
  return (
    <section id="home" className="hero relative isolate overflow-hidden bg-dark">
      {/* Clean photograph: no text, buttons or navigation embedded. */}
      <img
        src={heroBackground}
        alt="Advocate in formal courtroom attire in a warm law office with bookshelves and an Indian flag"
        className="hero-image absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="hero-shade pointer-events-none absolute inset-0 -z-10" />

      <div className="hero-content relative">
        <div className="mb-[clamp(20px,1.85vw,34px)] flex items-center gap-4">
          <p className="whitespace-nowrap text-[clamp(10px,0.97vw,17px)] font-semibold uppercase tracking-[0.25em] text-ivory">
            Advocate &amp; Legal Counsel
          </p>
          <span aria-hidden="true" className="h-px w-[clamp(32px,11vw,195px)] bg-primary/85" />
        </div>

        <h1 className="hero-title font-heading font-semibold text-ivory">
          We Earn Your<br />
          Trust and are<br />
          <span className="text-primary">Diligent</span> in Your<br />
          Case.
        </h1>

        <div className="mt-[clamp(24px,2.3vw,40px)] flex flex-wrap items-center gap-[clamp(12px,1.55vw,27px)]">
          <a
            href="#practice-areas"
            className="gold-button group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-[10px] px-[clamp(18px,1.7vw,30px)] py-3 text-[clamp(13px,1.05vw,18px)] font-semibold"
          >
            Explore Practice Areas
            <ArrowRight size={21} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border border-primary bg-black/25 px-[clamp(20px,1.7vw,30px)] py-3 text-[clamp(13px,1.05vw,18px)] font-medium text-ivory transition-colors hover:bg-primary hover:text-dark"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
