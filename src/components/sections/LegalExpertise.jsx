import { ArrowRight } from 'lucide-react';
import advocate from '../../assets/images/advocate-full-body.webp';
import { legalValues, legalPrinciples } from '../../config/legalExpertise';

function ValueItem({ icon: Icon, title, description }) {
  return (
    <li className="flex gap-4 border-b border-[#D9A650]/30 py-6 last:border-b-0 sm:gap-5">
      <Icon aria-hidden="true" strokeWidth={1.4} className="mt-1 size-9 shrink-0 text-[#9A681E] xl:size-11" />
      <div>
        <h3 className="text-base font-semibold uppercase tracking-wide text-[#142219] xl:text-lg">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#514E48] xl:text-base">{description}</p>
      </div>
    </li>
  );
}

export default function LegalExpertise() {
  return (
    <section id="legal-expertise" aria-labelledby="legal-expertise-heading" className="relative isolate overflow-hidden bg-[#F5F1E8] px-5 py-16 text-[#142219] sm:px-8 lg:py-20">
      <div className="relative mx-auto max-w-7xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-28 hidden select-none whitespace-nowrap text-center font-heading text-[clamp(3rem,8.4vw,8rem)] leading-none text-[#142219]/5 lg:block">LEGAL EXPERTISE</div>
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_.85fr_1fr] lg:gap-6 xl:gap-10">
          <div className="relative z-10 lg:pb-24">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-[#91601B] sm:text-sm"><span aria-hidden="true" className="h-px w-10 bg-[#D9A650]" />Our Legal Expertise</p>
            <h2 id="legal-expertise-heading" className="mt-6 font-heading text-[clamp(2.5rem,4.2vw,4.5rem)] font-semibold leading-[1.08] tracking-tight">Our Approach to <span className="block text-[#98681E]">Legal Practice</span></h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#514E48] xl:text-lg">At our chambers, professional values form the foundation of our approach to every legal matter.</p>
            <a href="#about" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#D9A650] bg-[#142219] px-6 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:bg-[#263B2C]">Learn More About Us <ArrowRight aria-hidden="true" className="size-4" /></a>
          </div>
          <div className="relative flex justify-center self-end">
            <img src={advocate} alt="Advocate in formal court attire, illustrative colour portrait" width="365" height="877" loading="lazy" decoding="async" className="h-[clamp(380px,49vw,680px)] w-auto max-w-full object-contain object-bottom" />
          </div>
          <ul className="relative z-10 lg:pb-20">
            {legalValues.map(value => <ValueItem key={value.title} {...value} />)}
          </ul>
        </div>
        <ul className="relative mt-8 grid divide-y divide-[#D9A650]/40 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-6">
          {legalPrinciples.map(({ title, description }) => (
            <li key={title} className="px-4 py-5 sm:py-2">
              <h3 className="font-heading text-3xl font-semibold xl:text-4xl">{title}</h3>
              <p className="mt-2 text-sm text-[#514E48]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
