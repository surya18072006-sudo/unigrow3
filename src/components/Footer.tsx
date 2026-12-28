import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import footerMeadowValley from '../assets/images/footer_meadow_valley_1798434745176.jpg';
import {
  BRAND,
  CatalogItem,
  PRODUCTS,
  PageRoute,
  SERVICES,
} from '../data/catalog';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectItem: (item: CatalogItem) => void;
  onOpenEstimate: (preselectName?: string) => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/unigrow_landscapes?dmpr=NGdhenZhcGhzNnBl',
    hoverClass: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:shadow-[#DD2A7B]/30',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@unigrowgardenshoplandscape9744?si=WCi-ZBsR85Cnccj5',
    hoverClass: 'hover:bg-[#FF0000] hover:shadow-[#FF0000]/30',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.75 15.5v-7l6.25 3.5-6.25 3.5Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/unigrowgardenshop',
    hoverClass: 'hover:bg-[#1877F2] hover:shadow-[#1877F2]/30',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.46c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.88 1.4-3.88 3.98v2.18H7.8v3h2.6V21h3.1Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/UnigrowS',
    hoverClass: 'hover:bg-black hover:shadow-black/25',
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/unigrow-garden-shop/',
    hoverClass: 'hover:bg-[#0A66C2] hover:shadow-[#0A66C2]/30',
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
];

export function Footer({ onNavigate, onSelectItem, onOpenEstimate }: FooterProps) {
  return (
    <footer className="bg-white text-[#1B221D] border-t border-[#E6E5DE] overflow-hidden">
      {/* Top Scenic Wildflower Valley CTA Banner */}
      <div className="group/banner relative w-full min-h-[340px] sm:min-h-[390px] lg:min-h-[430px] flex items-start justify-center overflow-hidden bg-white">
        <img
          src={footerMeadowValley}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none transition-transform duration-700 ease-out group-hover/banner:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        {/* Soft airy top veil fading cleanly into the white sky for high-contrast typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/75 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-32 sm:pb-36 text-center">
          <div className="text-xs font-medium text-[#3D4740] tracking-wide mb-3">
            {BRAND.tagline} · Est. {BRAND.established}
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.015em] text-[#1B221D] text-balance">
            Make Your Plants Happy and Healthy
          </h2>
          <p className="text-sm sm:text-[15px] text-[#354038] leading-relaxed max-w-xl mx-auto mt-4">
            Landscape architecture, irrigation engineering, garden maintenance, retail nursery supplies, and global cocopeat &amp; organic input exports built on a decade of horticultural rigor.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenEstimate()}
              className="group/cta inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 rounded-full bg-[#D8F36A] hover:bg-[#CBE952] text-[#1B221D] text-sm font-semibold shadow-sm hover:shadow-[0_10px_28px_rgba(27,34,29,0.16)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Estimate</span>
              <span className="w-8 h-8 rounded-full bg-[#1B221D] text-white flex items-center justify-center transition-transform duration-200 group-hover/cta:scale-105 group-hover/cta:translate-x-0.5">
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group/wa inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white border border-[#D8DCD4] hover:border-[#1E8E49]/50 text-[#1B221D] text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#1E8E49] transition-transform duration-200 group-hover/wa:scale-110" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp White Multi-Column Footer Body */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1: Brand Identity, Location & Social Icons */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="group/brand flex items-center gap-3.5 mb-4 text-left cursor-pointer"
                aria-label="UNIGROW Home"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden border border-[#E6E5DE] group-hover/brand:border-[#2C3A2F]/40 bg-white shrink-0 shadow-xs group-hover/brand:shadow-md transition-all duration-200 group-hover/brand:scale-105">
                  <img
                    src={BRAND.logo}
                    alt="UNIGROW — Make Your Plants Happy and Healthy"
                    className="w-full h-full object-contain p-0.5"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl text-[#1B221D] group-hover/brand:text-[#2C3A2F] leading-tight tracking-tight transition-colors duration-200">
                    {BRAND.parent}
                    <sup className="text-[11px] font-semibold text-[#646D66] ml-0.5">&reg;</sup>
                  </div>
                  <div className="text-xs font-semibold text-[#D95A22] mt-1 leading-snug">
                    Make Your Plants Happy and Healthy
                  </div>
                  <div className="text-[11px] text-[#646D66] mt-0.5">
                    {BRAND.tagline} · Est. {BRAND.established}
                  </div>
                </div>
              </button>
              <p className="text-xs sm:text-sm text-[#505A53] leading-relaxed max-w-xs">
                Serving residential, commercial &amp; agricultural export partners from {BRAND.headCity}.
              </p>
            </div>

            {/* Social Media Icons (lower left above copyright bar) */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow UNIGROW on ${social.name}`}
                  title={social.name}
                  className={`w-9 h-9 rounded-full bg-[#1B221D] text-white hover:-translate-y-1 hover:scale-110 hover:shadow-lg transition-all duration-200 flex items-center justify-center ${social.hoverClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-[#1B221D] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#505A53]">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('home', 'about')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('home', 'projects')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  Our Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('exports')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  Global Exports
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('home', 'blog')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  Insights &amp; Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Catalog */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-[#1B221D] mb-4">
              Services &amp; Catalog
            </h3>
            <div className="grid grid-cols-1 justify-items-start gap-2.5 text-sm text-[#505A53]">
              {SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => onSelectItem(srv)}
                  className="text-left inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  {srv.name}
                </button>
              ))}
              {PRODUCTS.slice(0, 4).map((prd) => (
                <button
                  key={prd.id}
                  onClick={() => onSelectItem(prd)}
                  className="text-left inline-block relative hover:text-[#1B221D] hover:translate-x-1 transition-all duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#2C3A2F] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  {prd.name}
                </button>
              ))}
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-[#1B221D] mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-[#505A53]">
              <a
                href={`tel:${BRAND.phoneHref}`}
                className="group/contact flex items-start gap-2.5 rounded-lg -mx-2 px-2 py-1.5 hover:bg-[#F4F2ED] hover:text-[#1B221D] transition-all duration-200 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D95A22] mt-0.5 shrink-0 transition-transform duration-200 group-hover/contact:scale-110 group-hover/contact:-rotate-6" />
                <span className="transition-transform duration-200 group-hover/contact:translate-x-0.5">{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="group/contact flex items-start gap-2.5 rounded-lg -mx-2 px-2 py-1.5 hover:bg-[#F4F2ED] hover:text-[#1B221D] transition-all duration-200 break-all"
              >
                <Mail className="w-4 h-4 text-[#D95A22] mt-0.5 shrink-0 transition-transform duration-200 group-hover/contact:scale-110" />
                <span className="transition-transform duration-200 group-hover/contact:translate-x-0.5">{BRAND.email}</span>
              </a>
              <a
                href={`mailto:${BRAND.exportEmail}`}
                className="group/contact flex items-start gap-2.5 rounded-lg -mx-2 px-2 py-1.5 hover:bg-[#F4F2ED] hover:text-[#1B221D] transition-all duration-200 break-all"
              >
                <Mail className="w-4 h-4 text-[#2C3A2F] mt-0.5 shrink-0 transition-transform duration-200 group-hover/contact:scale-110" />
                <span className="transition-transform duration-200 group-hover/contact:translate-x-0.5">{BRAND.exportEmail} (Exports)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Divider & Copyright Bar */}
        <div className="border-t border-[#E6E5DE] pt-6 flex flex-col md:grid md:grid-cols-3 items-center gap-4 text-xs text-[#646D66]">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {BRAND.parent}. All rights reserved.
          </p>
          <p className="text-center">
            Powered by{' '}
            <a
              href="https://shriprocraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#1B221D] hover:text-[#D95A22] underline underline-offset-4 decoration-[#1B221D]/30 hover:decoration-[#D95A22] hover:-translate-y-0.5 transition-all duration-200 font-semibold"
            >
              ShriProCraft
            </a>
          </p>
          <div className="flex items-center justify-center md:justify-end gap-5">
            <button
              onClick={() => onNavigate('exports')}
              className="relative hover:text-[#1B221D] transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#1B221D] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              Export Terms
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="relative hover:text-[#1B221D] transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-[#1B221D] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              Site Consultation Policy
            </button>
          </div>
        </div>
      </div>

      {/* Architectural Bottom Wordmark Strip (dedicated band below content) */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pt-2"
      >
        <div className="font-display font-extrabold tracking-tight text-center leading-[0.76] text-[#F1F0EC] hover:text-[#DFE5DC] hover:-translate-y-1 transition-all duration-500 ease-out text-[17vw] xl:text-[215px] -mb-[0.14em] whitespace-nowrap cursor-default">
          {BRAND.parent}
        </div>
      </div>
    </footer>
  );
}
