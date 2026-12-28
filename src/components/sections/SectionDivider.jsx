import { Scale } from 'lucide-react';

export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 z-30 flex w-full max-w-7xl -translate-x-1/2 -translate-y-1/2 items-center gap-3 bg-transparent px-4 sm:gap-6 sm:px-10">
      <span className="h-0.5 flex-1 bg-linear-to-r from-transparent to-[#D9A650]" />
      <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-2 border-[#D9A650] bg-[#142219] shadow-lg sm:size-24 lg:size-28">
        <Scale strokeWidth={1.5} className="size-10 text-[#D9A650] sm:size-12 lg:size-14" />
      </div>
      <span className="h-0.5 flex-1 bg-linear-to-l from-transparent to-[#D9A650]" />
    </div>
  );
}
