import { CalendarDays, UsersRound, Phone } from 'lucide-react';

const actions = [
  { icon: CalendarDays, label: 'Book an', title: 'Appointment', href: '#contact' },
  { icon: UsersRound, label: 'Join Our', title: 'Team', href: '#careers' },
  { icon: Phone, label: 'Contact Our', title: 'Chambers', href: '#contact' },
];

export default function QuickActions() {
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
