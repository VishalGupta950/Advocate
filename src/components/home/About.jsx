import { ArrowRight, BookOpen, Gavel, LockKeyhole, Scale } from 'lucide-react';
import courtImage from '../../assets/images/high-court.webp';

const principles = [
  { title: 'Integrity', description: 'Upholding honesty and professional ethics.', Icon: Scale },
  { title: 'Confidentiality', description: 'Respecting client privacy and sensitive legal matters.', Icon: LockKeyhole },
  { title: 'Diligence', description: 'Approaching every legal matter with care and attention.', Icon: BookOpen },
  { title: 'Professional Responsibility', description: 'Respecting the law and the judicial process.', Icon: Gavel },
];

function PrincipleCard({ title, description, Icon }) {
  return (
    <li className="flex items-start gap-4 rounded-xl border border-[#e6ddd0] px-4 py-3 xl:items-center xl:px-5">
      <Icon aria-hidden="true" strokeWidth={1.6} className="mt-1 size-8 shrink-0 text-[#a97715] xl:size-10" />
      <div className="min-w-0">
        <h4 className="text-base font-semibold leading-tight xl:text-lg">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-[#35332e]">{description}</p>
      </div>
    </li>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative isolate overflow-hidden bg-[#fbf5ee] text-[#191b16] lg:grid lg:grid-cols-2">
      <div className="relative z-10 px-6 pb-12 pt-44 sm:px-10 sm:pb-14 sm:pt-48 md:pt-24 lg:pb-10 lg:pl-[9.5%] lg:pr-4 lg:pt-24 xl:pb-12 xl:pt-28 2xl:pb-14">
        <div className="flex items-center gap-5">
          <span className="text-sm font-semibold uppercase tracking-wide xl:text-base">About Our Chambers</span>
          <span aria-hidden="true" className="h-px w-16 bg-[#ad7b1c]" />
        </div>
        <h2 id="about-heading" className="mt-5 font-heading text-[clamp(2.15rem,4vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
          Rooted in Law.<br />Committed to <em className="text-[#a97715]">Justice.</em>
        </h2>
        <div className="mt-5 space-y-4 text-[15px] leading-[1.55] text-[#292923] xl:text-[17px]">
          <p>South Asian Law Chambers is a legal practice guided by the principles of justice, integrity and professional ethics.</p>
          <p>Our approach to legal representation is founded on a thorough understanding of the law, careful attention to detail and clear communication. We believe in upholding the rule of law while respecting the rights and interests of those we represent.</p>
        </div>
        <div className="mt-6 flex items-center gap-5" id="core-principles">
          <h3 className="text-xl font-semibold tracking-tight xl:text-2xl">Core Principles</h3>
          <span aria-hidden="true" className="h-px w-16 bg-[#ad7b1c]" />
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {principles.map((principle) => <PrincipleCard key={principle.title} {...principle} />)}
        </ul>
        {/* Replace this anchor with the dedicated About page when it is implemented. */}
        <a href="#about-heading" className="mt-7 inline-flex items-center gap-4 rounded-xl border-2 border-[#b78629] bg-[#192115] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#303b28] xl:text-base">
          About Our Chambers <ArrowRight aria-hidden="true" size={20} />
        </a>
      </div>
      <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-full">
        <img src={courtImage} alt="Illustrative view of the Punjab and Haryana High Court, Chandigarh" loading="lazy" decoding="async" className="h-full w-full object-cover object-right lg:absolute lg:inset-0" />
      </div>
    </section>
  );
}
