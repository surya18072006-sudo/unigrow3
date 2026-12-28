import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  BRAND,
  CatalogItem,
  PRODUCTS,
  PageRoute,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectItem: (item: CatalogItem) => void;
  onOpenEstimate: (preselectName?: string) => void;
}

export function Header({
  activeRoute,
  onNavigate,
  onSelectItem,
  onOpenEstimate,
}: HeaderProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (route: PageRoute, sectionId?: string) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E0E5DE]">
      {/* Top Utility Bar (compact desktop strip) */}
      <div className="hidden md:block bg-[#0E1E17] text-[#E4ECE7]">
        <div className="max-w-[1380px] mx-auto px-6 h-8 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#D95A22]" />
              {BRAND.email}
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href={`tel:${BRAND.phoneHref}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#D95A22]" />
              {BRAND.phone}
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#5BD187]" />
              WhatsApp Quick Chat
            </a>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="text-white/60 hidden lg:inline whitespace-nowrap shrink-0">
              Follow {BRAND.parent}
            </span>
            <div className="flex items-center gap-2.5">
              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="text-white/75 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-white/75 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1a22.8 22.8 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-white/75 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-white/75 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M6.9 8.6v11.6H3.2V8.6h3.7Zm.2-3.4a1.9 1.9 0 0 1-2 1.9A1.9 1.9 0 0 1 3 5.2a1.9 1.9 0 0 1 2-1.9c1.2 0 2 .8 2 1.9ZM20.8 13.5v6.7h-3.7v-6.2c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.4H9.3V8.6h3.6v1.6c.5-.8 1.4-1.9 3.4-1.9 2.5 0 4.5 1.6 4.5 5.2Z" />
                </svg>
              </a>
              {/* X / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="text-white/75 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                  <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.9L5.9 22H2.8l7.3-8.4L1 2h6.3l4.4 6.2L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header: Logo + Name + Visible 6-Link Pill Navigation + CTA */}
      <div className="relative" ref={megaRef}>
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-[76px] sm:h-[88px] flex items-center justify-between gap-2 md:gap-4">
          {/* Exact Attached UNIGROW Logo + Crisp Readable Name & Slogan */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 sm:gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="UNIGROW Home"
          >
            <span className="w-14 h-14 sm:w-[68px] sm:h-[68px] xl:w-[76px] xl:h-[76px] rounded-full overflow-hidden border border-[#D4DBD2] shadow-sm bg-white shrink-0 block transition-transform duration-200 group-hover:scale-105">
              <img
                src={BRAND.logo}
                alt="UNIGROW — Make Your Plants Happy and Healthy"
                className="w-full h-full object-contain p-0.5"
                referrerPolicy="no-referrer"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg sm:text-xl xl:text-2xl tracking-tight text-[#163B2A] whitespace-nowrap">
                {BRAND.parent}
                <sup className="text-[9px] sm:text-[10px] font-semibold text-[#525D57] ml-0.5 top-[-0.85em]">&reg;</sup>
              </span>
              <span className="hidden sm:block md:hidden xl:block text-[11px] font-semibold text-[#D95A22] tracking-tight mt-1 whitespace-nowrap">
                Make Your Plants Happy and Healthy
              </span>
            </span>
          </button>

          {/* Primary 6 Navigation Links — Sleek Eco-Luxury Pill Capsule (visible md+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[#F3F4F0] border border-[#DDE2D9] shadow-[inset_0_1px_2px_rgba(18,24,21,0.03)] text-[12px] lg:text-[13px] font-semibold text-[#334039]"
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'home'
                  ? 'bg-white text-[#163B2A] shadow-sm'
                  : 'hover:text-[#163B2A] hover:bg-white/60'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('home', 'about')}
              className="px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all hover:text-[#163B2A] hover:bg-white/60"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('home', 'services')}
              className="px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all hover:text-[#163B2A] hover:bg-white/60"
            >
              Services
            </button>

            {/* Products Mega-Menu Trigger */}
            <button
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1 px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                megaOpen || activeRoute === 'detail'
                  ? 'bg-white text-[#163B2A] shadow-sm'
                  : 'hover:text-[#163B2A] hover:bg-white/60'
              }`}
            >
              Products
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  megaOpen ? 'rotate-180 text-[#D95A22]' : ''
                }`}
              />
            </button>

            <button
              onClick={() => handleNavClick('exports')}
              className={`px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'exports'
                  ? 'bg-white text-[#163B2A] shadow-sm'
                  : 'hover:text-[#163B2A] hover:bg-white/60'
              }`}
            >
              Exports
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-2.5 lg:px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'contact'
                  ? 'bg-white text-[#163B2A] shadow-sm'
                  : 'hover:text-[#163B2A] hover:bg-white/60'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onOpenEstimate()}
              className="inline-flex items-center justify-center px-4 lg:px-6 h-10 lg:h-11 rounded-full bg-[#D95A22] hover:bg-[#BE4B18] text-white text-xs lg:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Get Estimate
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCE2DA] bg-white text-[#121815] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Compact Scrollable 6-Link Pill Navigation Strip for narrow screens (< 768px) */}
        <div className="md:hidden px-3 pb-2.5">
          <nav
            aria-label="Mobile Quick Navigation"
            className="flex items-center gap-1 p-1 rounded-full bg-[#F3F4F0] border border-[#DDE2D9] overflow-x-auto no-scrollbar text-xs font-semibold text-[#334039]"
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'home' ? 'bg-white text-[#163B2A] shadow-sm' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('home', 'about')}
              className="px-3 py-1.5 rounded-full whitespace-nowrap shrink-0"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('home', 'services')}
              className="px-3 py-1.5 rounded-full whitespace-nowrap shrink-0"
            >
              Services
            </button>
            <button
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 ${
                megaOpen || activeRoute === 'detail' ? 'bg-white text-[#163B2A] shadow-sm' : ''
              }`}
            >
              Products
              <ChevronDown className={`w-3 h-3 transition-transform ${megaOpen ? 'rotate-180 text-[#D95A22]' : ''}`} />
            </button>
            <button
              onClick={() => handleNavClick('exports')}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'exports' ? 'bg-white text-[#163B2A] shadow-sm' : ''
              }`}
            >
              Exports
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all ${
                activeRoute === 'contact' ? 'bg-white text-[#163B2A] shadow-sm' : ''
              }`}
            >
              Contact Us
            </button>
          </nav>
        </div>

        {/* Mega-Menu Dropdown anchored cleanly to the bottom edge of the header */}
        {megaOpen && (
          <div className="animate-dropdown-enter absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[min(960px,calc(100vw-32px))] max-h-[75vh] overflow-y-auto bg-white border border-[#E0E5DE] rounded-2xl shadow-xl p-5 sm:p-6 z-50">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#E8ECE7]">
                  <span className="text-xs font-semibold text-[#4A6557]">
                    Garden Supply &amp; Agricultural Catalog
                  </span>
                  <button
                    onClick={() => handleNavClick('home', 'products')}
                    className="text-xs font-semibold text-[#D95A22] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Browse All
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {PRODUCTS.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => {
                        setMegaOpen(false);
                        onSelectItem(product);
                      }}
                      className="group flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#F6F7F4] text-left transition-colors cursor-pointer"
                    >
                      <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-[#E8EDE9]">
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#121815] group-hover:text-[#163B2A] truncate">
                          {product.name}
                        </div>
                        <div className="text-[11px] text-[#525D57] line-clamp-1">
                          {product.category}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-[#0E1E17] text-white rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-[#9EB7A8] mb-2">
                    Bulk &amp; Global Export
                  </p>
                  <h4 className="font-display font-bold text-lg leading-snug mb-2">
                    Container-Load Cocopeat &amp; Inputs
                  </h4>
                  <p className="text-xs text-white/75 leading-relaxed mb-4">
                    Triple-washed low-EC blocks, hydroponic grow slabs, and lab-tested bio fertilizers shipped to 12+ countries.
                  </p>
                </div>
                <button
                  onClick={() => handleNavClick('exports')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#D95A22] hover:bg-[#BE4B18] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Explore Exports
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer — 6 matching primary links */}
      {mobileMenuOpen && (
        <div className="animate-dropdown-enter md:hidden bg-white border-t border-[#E0E5DE] max-h-[82vh] overflow-y-auto px-4 sm:px-6 py-5 shadow-xl">
          <div className="flex flex-col divide-y divide-[#EEF1EC] text-sm font-medium">
            <button onClick={() => handleNavClick('home')} className="py-3 text-left text-[#121815]">
              Home
            </button>
            <button onClick={() => handleNavClick('home', 'about')} className="py-3 text-left text-[#121815]">
              About Us
            </button>
            <button onClick={() => handleNavClick('home', 'services')} className="py-3 text-left text-[#121815]">
              Services
            </button>
            <div className="py-2">
              <button
                onClick={() => setMobileProductsOpen((p) => !p)}
                className="w-full py-1.5 flex items-center justify-between text-left text-[#121815]"
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileProductsOpen && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-2 pl-2">
                  {PRODUCTS.map((prd) => (
                    <button
                      key={prd.id}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSelectItem(prd);
                      }}
                      className="py-2 px-2.5 text-left text-xs text-[#37423D] hover:bg-[#F6F7F4] rounded-lg"
                    >
                      {prd.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => handleNavClick('exports')} className="py-3 text-left text-[#121815]">
              Exports
            </button>
            <button onClick={() => handleNavClick('contact')} className="py-3 text-left text-[#121815]">
              Contact Us
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E0E5DE] flex flex-wrap gap-3 text-xs text-[#525D57]">
            <a href={`tel:${BRAND.phoneHref}`} className="inline-flex items-center gap-1.5 font-medium text-[#163B2A]">
              <Phone className="w-3.5 h-3.5" /> {BRAND.phone}
            </a>
            <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-1.5 font-medium text-[#163B2A]">
              <Mail className="w-3.5 h-3.5" /> {BRAND.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
