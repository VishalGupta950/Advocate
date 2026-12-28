import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "../../assets/logos/logo-white.png";
import { navLinks } from "../../config/navigation";

const Navbar = ({ isBlogPage = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeHref = isBlogPage ? "/blog" : "#home";
  const homeLinkPrefix = isBlogPage ? "/" : "";
  const links = navLinks.map(({ label, href }) => ({
    label,
    href: href.startsWith("#") ? homeLinkPrefix + href : href,
    isCurrent: href === activeHref,
  }));

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[84px] items-center justify-between gap-5 px-[5.7%] min-[1100px]:h-[clamp(78px,5.6vw,108px)] min-[1100px]:gap-[2vw] min-[1100px]:pr-[2%]"
      >
        <div className="flex shrink-0 items-center gap-[2vw]">
          <a href={homeLinkPrefix + "#home"} aria-label="South Asian Law Chambers home">
            <img
              src={logo}
              alt="South Asian Law Chambers — Advocates & Solicitors"
              width="2000"
              height="580"
              className="h-auto w-[clamp(178px,17.5vw,300px)]"
            />
          </a>
          <span className="hidden h-12 w-px bg-ivory/45 min-[1300px]:block" />
          <span className="hidden whitespace-nowrap text-[clamp(12px,1vw,17px)] font-medium text-primary min-[1300px]:block">
            Advocate &amp; Legal Counsel
          </span>
        </div>

        <ul className="ml-auto hidden items-center gap-[2.1vw] min-[1100px]:flex">
          {links.map(({ label, href, isCurrent }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={`nav-link flex items-center gap-2 whitespace-nowrap text-[clamp(13px,1.02vw,18px)] font-medium transition-colors hover:text-primary ${isCurrent ? "nav-link-active text-primary" : "text-ivory"}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={homeLinkPrefix + "#contact"}
          className="gold-button hidden shrink-0 items-center justify-center gap-2.5 rounded-[10px] px-[1.3vw] py-3.5 text-[clamp(13px,1vw,18px)] font-semibold min-[1100px]:inline-flex"
        >
          <Phone size={19} aria-hidden="true" />
          Get in Touch
        </a>

        <button
          type="button"
          className="rounded-md border border-white/35 bg-black/35 p-2.5 min-[1100px]:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <ul
          id="mobile-navigation"
          className="mx-5 space-y-1 rounded-xl border border-white/15 bg-[#17130f] p-4 shadow-xl min-[1100px]:hidden"
        >
          {links.map(({ label, href, isCurrent }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-medium hover:bg-white/10 hover:text-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
