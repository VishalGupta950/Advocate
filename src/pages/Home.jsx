import { ArrowRight, BookOpen, CalendarDays, Gavel, LockKeyhole, Phone, Scale, UsersRound } from 'lucide-react';
import heroBackground from '../assets/images/hero-background.webp';
import courtImage from '../assets/images/high-court.webp';

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-end overflow-hidden bg-dark sm:min-h-[max(100svh,700px)] sm:items-center min-[1100px]:min-h-[max(100svh,650px)]">
      {/* Clean photograph: no text, buttons or navigation embedded. */}
      <img
        src={heroBackground}
        alt="Advocate in formal courtroom attire in a warm law office with bookshelves and an Indian flag"
        className="absolute inset-0 -z-20 h-[60%] w-full object-cover object-[60%_45%] sm:h-full sm:object-[59%_center] min-[1100px]:object-[8%_50%]"
        fetchPriority="high"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10
          bg-[linear-gradient(180deg,rgba(0,0,0,.65)_0%,transparent_17%,transparent_29%,#13110f_59%)]
          sm:bg-[linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.45)_50%,rgba(0,0,0,.05)),linear-gradient(180deg,rgba(0,0,0,.45),transparent_28%)]
          min-[1100px]:bg-[linear-gradient(180deg,rgba(0,0,0,.32),transparent_18%),linear-gradient(90deg,rgba(0,0,0,.38),rgba(0,0,0,.14)_37%,transparent_60%)]"
      />

      <div className="relative w-full px-[22px] pt-[max(330px,46svh)] pb-[42px] sm:pt-[105px] sm:pr-6 sm:pb-[100px] sm:pl-[6%] min-[1100px]:-translate-y-[2.8vh] min-[1100px]:pl-[8.5%]">
        <div className="mb-[clamp(20px,1.85vw,34px)] flex items-center gap-4">
          <p className="whitespace-nowrap text-[clamp(10px,0.97vw,17px)] font-semibold uppercase tracking-[0.25em] text-ivory">
            Advocate &amp; Legal Counsel
          </p>
          <span aria-hidden="true" className="h-px w-[clamp(32px,11vw,195px)] bg-primary/85" />
        </div>

        <h1 className="font-heading text-[clamp(36px,9vw,54px)] leading-[1.04] font-semibold tracking-[-.01em] text-ivory sm:text-[clamp(48px,4.1vw,76px)]">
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
}

const actions = [
  { icon: CalendarDays, label: 'Book an', title: 'Appointment', href: '#contact' },
  { icon: UsersRound, label: 'Join Our', title: 'Team', href: '#careers' },
  { icon: Phone, label: 'Contact Our', title: 'Chambers', href: '#contact' },
];

export function QuickActions() {
  return (
    <section aria-label="Quick actions" className="relative z-20 h-0 px-5">
      <div className="mx-auto grid max-w-7xl -translate-y-1/2 overflow-hidden rounded-xl border border-[#ded5c5] bg-[#f8f3eb] shadow-xl md:grid-cols-3">
        {actions.map(({ icon: Icon, label, title, href }, index) => (
          <a key={title} href={href} className={`group flex min-h-24 items-center justify-start gap-5 px-7 py-5 transition-colors md:min-h-28 md:justify-center lg:gap-7 ${index === 1 ? 'bg-[#142219] text-[#f8f3eb] hover:bg-[#203528]' : 'bg-[#f8f3eb] text-[#142219] hover:bg-[#eee5d6]'} ${index > 0 ? 'border-t border-[#ded5c5] md:border-t-0 md:border-l' : ''}`}>
            <Icon aria-hidden="true" className="size-10 shrink-0 text-[#b48a35] lg:size-12" strokeWidth={1.7} />
            <span><span className="block text-sm font-medium">{label}</span><span className="block text-xl font-bold lg:text-2xl">{title}</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}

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

export function About() {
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
