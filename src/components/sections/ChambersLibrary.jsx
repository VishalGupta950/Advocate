import { useState } from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import libraryImage from '../../assets/images/chambers-library.webp';
import libraryDetail from '../../assets/images/chambers-library-detail.webp';

const photographs = [
  { src: libraryImage, alt: 'Chambers library with legal books, chandelier and consultation table' },
  { src: libraryDetail, alt: 'Alternate view of the chambers library and research workspace' },
];

export default function ChambersLibrary() {
  const [activePhoto, setActivePhoto] = useState(0);
  const photograph = photographs[activePhoto];

  return (
    <section id="chambers-library" aria-labelledby="chambers-library-heading" className="relative isolate overflow-hidden bg-[#141414] text-[#F5F1E8] lg:grid lg:min-h-[clamp(560px,56vw,850px)] lg:grid-cols-2">
      <div className="relative h-[clamp(340px,100vw,540px)] lg:static lg:h-auto">
        <img src={photograph.src} alt={photograph.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[center_46%] lg:w-[57%]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_65%,#141414_100%)] lg:bg-[linear-gradient(90deg,transparent_35%,rgba(20,20,20,.18)_43%,#141414_57%)]" />
      </div>

      <div className="relative z-10 px-6 pb-14 pt-2 sm:px-10 sm:pb-16 lg:col-start-2 lg:self-center lg:py-20 lg:pl-[7%] lg:pr-[9%]">
        <Scale aria-hidden="true" strokeWidth={0.9} className="pointer-events-none absolute -bottom-8 -right-12 -z-10 size-64 text-[#D9A650]/10 lg:size-80" />
        <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A650] sm:text-sm">
          <span aria-hidden="true" className="h-px w-10 shrink-0 bg-[#D9A650]" />
          Inside Our Chambers
        </div>
        <h2 id="chambers-library-heading" className="mt-6 font-heading text-[clamp(2rem,4.1vw,4.5rem)] font-semibold uppercase leading-[1.13] tracking-[-0.025em]">
          A Space for<br />
          <span className="text-[#D9A650]">Legal Excellence.</span>
        </h2>
        <p className="mt-5 font-heading text-[clamp(1.1rem,1.65vw,1.65rem)] italic leading-relaxed">
          Rooted in Knowledge. Guided by Integrity.
        </p>
        <p className="mt-6 max-w-xl text-[clamp(0.9375rem,1.3vw,1.125rem)] leading-[1.75] text-[#F5F1E8]/85">
          Our chambers reflect a commitment to legal scholarship, thoughtful consultation and professional practice. With an extensive collection of legal literature and a dedicated workspace, we provide an environment that supports legal research, preparation and meaningful discussions.
        </p>
        <button type="button" onClick={() => setActivePhoto((current) => (current + 1) % photographs.length)} className="group mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center gap-4 rounded-md border-2 border-[#D9A650] px-6 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:bg-[#D9A650] hover:text-[#141414] sm:text-base" aria-label="Explore our chambers: show next photograph">
          Explore Our Chambers
          <ArrowRight aria-hidden="true" size={21} className="text-[#D9A650] transition-transform group-hover:translate-x-1 group-hover:text-[#141414]" />
        </button>
        <span className="sr-only" aria-live="polite">Photograph {activePhoto + 1} of {photographs.length}: {photograph.alt}</span>
      </div>
    </section>
  );
}
