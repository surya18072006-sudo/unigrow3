import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  FlaskConical,
  Flower2,
  Gift,
  Layers,
  Leaf,
  Package,
  Play,
  Sprout,
  Sun,
  Users,
  Waves,
  Wrench,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BRAND,
  BlogArticle,
  CatalogItem,
  KEY_STATS,
  PRODUCTS,
  PROJECTS,
  PageRoute,
  ProjectCategory,
  SERVICES,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import heroDriftwoodBg from '../assets/images/hero_driftwood_bg_1798343677648.jpg';
import heroCardPot from '../assets/images/hero_card_pot_1798343678262.jpg';
import heroCardTerrarium from '../assets/images/hero_card_terrarium_1798343678467.jpg';

interface HomePageProps {
  onSelectItem: (item: CatalogItem) => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenEstimate: (preselectName?: string) => void;
  onOpenArticle: (article: BlogArticle) => void;
}

const iconMap: Record<string, typeof Sprout> = {
  Sprout,
  Compass,
  Droplets,
  Waves,
  CalendarCheck,
  Flower2,
  Gift,
  Box,
  Leaf,
  FlaskConical,
  Layers,
  Package,
  Sun,
  Wrench,
};

const PROJECT_TABS: ProjectCategory[] = [
  'All',
  'Landscaping',
  'Gardening',
  'Fountains',
  'Irrigation',
  'Maintenance',
];

export function HomePage({
  onSelectItem,
  onNavigate,
  onOpenEstimate,
  onOpenArticle,
}: HomePageProps) {
  // Showcase tab: keep both visible OR let users filter smoothly
  const [catalogView, setCatalogView] = useState<'all' | 'services' | 'products'>('all');

  // About Us expand toggle
  const [storyExpanded, setStoryExpanded] = useState(false);

  // Quick Estimate inline widget
  const [estItem, setEstItem] = useState(SERVICES[0].name);
  const [estName, setEstName] = useState('');
  const [estPhone, setEstPhone] = useState('');
  const [estEmail, setEstEmail] = useState('');
  const [estError, setEstError] = useState('');
  const [estRef, setEstRef] = useState<string | null>(null);

  // Projects portfolio filter & Load More
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [visibleProjects, setVisibleProjects] = useState(6);

  // Blog pagination (3 articles per page)
  const [blogPage, setBlogPage] = useState(1);
  const articlesPerPage = 3;
  const totalBlogPages = Math.ceil(BLOG_ARTICLES.length / articlesPerPage);
  const displayedArticles = BLOG_ARTICLES.slice(
    (blogPage - 1) * articlesPerPage,
    blogPage * articlesPerPage
  );

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);
  const shownProjects = filteredProjects.slice(0, visibleProjects);

  const handleQuickEstimate = (e: FormEvent) => {
    e.preventDefault();
    if (!estName.trim() || !estPhone.trim() || !estEmail.trim()) {
      setEstError('Please complete your name, phone number, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estEmail.trim())) {
      setEstError('Please enter a valid email address.');
      return;
    }
    setEstError('');
    const refId = `UG-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('unigrow_enquiries') || '[]');
      existing.unshift({
        refId,
        type: 'inline_quick_estimate',
        item: estItem,
        name: estName.trim(),
        phone: estPhone.trim(),
        email: estEmail.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('unigrow_enquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
    setEstRef(refId);
  };

  return (
    <main>
      {/* 1. HERO SECTION — Editorial Botanical Composition */}
      <section className="relative w-full min-h-[600px] lg:min-h-[680px] overflow-hidden bg-[#EBEAE5] border-b border-[#E0E2DA]">
        {/* Clean Mossy Driftwood & Dappled Shadow Background */}
        <img
          src={heroDriftwoodBg}
          alt="Moss-covered natural driftwood and river stones in soft diffused morning light"
          className="absolute inset-0 w-full h-full object-cover object-[center_bottom] select-none pointer-events-none"
          loading="eager"
        />

        {/* Delicate left-edge light veil to preserve razor-sharp dark typography without hiding the driftwood */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#EFECE6]/70 via-[#EFECE6]/22 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F2F0EB]/60 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left Editorial Headline & CTAs */}
            <div className="lg:col-span-6 xl:col-span-6 lg:pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F4035] mb-4 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>NATURAL LIVING &middot; SINCE 2013</span>
              </p>

              <h1
                className="font-normal text-[#1B221D] tracking-[-0.015em] leading-[1.06] text-[clamp(2.25rem,3.85vw,3.45rem)] max-w-[580px] text-balance"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Everything You Need for a Beautiful Green Space
              </h1>

              <p className="mt-5 text-[15px] sm:text-base text-[#36403A] leading-relaxed max-w-[490px]">
                Expert landscaping, quality garden supplies, and horticultural care across Coimbatore, Dharmapuri, and beyond to help your outdoor space thrive all year round.
              </p>

              {/* Signature Split-Capsule Primary CTA */}
              <div className="mt-7 flex flex-col items-start gap-5">
                <button
                  onClick={() => onNavigate('home', 'products')}
                  className="group inline-flex items-center rounded-full border border-[#2C3A2F]/40 bg-white/45 hover:bg-white/75 backdrop-blur-sm p-1 transition-all cursor-pointer shadow-[0_6px_20px_rgba(27,34,29,0.06)]"
                >
                  <span className="inline-flex items-center px-6 sm:px-7 h-11 rounded-full bg-[#2C3A2F] group-hover:bg-[#1E2A21] text-white text-xs sm:text-[13px] font-semibold tracking-tight transition-colors whitespace-nowrap">
                    Explore Our Collection
                  </span>
                  <span className="inline-flex items-center justify-center w-10 h-10 text-[#1B221D] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                {/* Signature Play CTA */}
                <button
                  onClick={() => onOpenEstimate('Landscaping Design')}
                  className="group inline-flex items-center gap-3.5 text-left cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-[#2C3A2F] group-hover:bg-[#1E2A21] text-white flex items-center justify-center shadow-md shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-semibold text-[#1B221D] group-hover:text-[#D95A22] transition-colors">
                      Free Garden Consultation
                    </span>
                    <span className="text-xs text-[#435048] mt-0.5">
                      (2D/3D Masterplans &amp; Site Visits)
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right Staggered Showcase Cards + Vertical Feature Stack */}
            <div className="lg:col-span-6 xl:col-span-6 flex flex-col gap-5 sm:gap-6">
              {/* Top Row: Square Story Card + Vertical 3 Icon Badges */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-between lg:justify-end gap-6 sm:gap-6">
                {/* Floating Square Ceramic Planter Card */}
                <button
                  onClick={() => onNavigate('home', 'about')}
                  className="group relative w-full sm:w-[265px] lg:w-[260px] xl:w-[285px] aspect-square rounded-[28px] border-[3px] border-white overflow-hidden shadow-[0_20px_44px_rgba(24,33,26,0.16)] text-left shrink-0 cursor-pointer bg-[#DCD8CE]"
                >
                  <img
                    src={heroCardPot}
                    alt="Minimalist ceramic planter with green botanical foliage"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A241C]/72 via-[#1A241C]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div>
                      <span className="block text-xs font-medium text-white/90 mb-1">
                        About Us
                      </span>
                      <span
                        className="block text-2xl sm:text-[26px] leading-[1.08] text-white font-normal"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        Back to living
                        <br />
                        essentials.
                      </span>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-white text-[#1B221D] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {/* Vertical Stack of 3 Minimal Circular Icon Badges */}
                <div className="flex sm:flex-col justify-between sm:justify-start gap-3 sm:gap-5 pt-1 sm:pt-3 lg:pr-4 xl:pr-8 shrink-0">
                  <button
                    onClick={() => onNavigate('home', 'products')}
                    className="group flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span className="w-11 h-11 rounded-full border border-[#C6C9C1] bg-white/60 backdrop-blur-sm text-[#1F2A22] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#2C3A2F] group-hover:text-white group-hover:border-[#2C3A2F]">
                      <Leaf className="w-4 h-4" />
                    </span>
                    <span className="hidden sm:block leading-snug">
                      <span className="block text-xs font-semibold text-[#1B221D]">
                        Garden Supplies
                      </span>
                      <span className="block text-[11px] text-[#455049] tabular-nums">
                        10+ Categories
                      </span>
                    </span>
                  </button>

                  <button
                    onClick={() => onNavigate('home', 'projects')}
                    className="group flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span className="w-11 h-11 rounded-full border border-[#C6C9C1] bg-white/60 backdrop-blur-sm text-[#1F2A22] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#2C3A2F] group-hover:text-white group-hover:border-[#2C3A2F]">
                      <Award className="w-4 h-4" />
                    </span>
                    <span className="hidden sm:block leading-snug">
                      <span className="block text-xs font-semibold text-[#1B221D]">
                        Projects Done
                      </span>
                      <span className="block text-[11px] text-[#455049] tabular-nums">
                        1,350+
                      </span>
                    </span>
                  </button>

                  <button
                    onClick={() => onNavigate('home', 'testimonials')}
                    className="group flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span className="w-11 h-11 rounded-full border border-[#C6C9C1] bg-white/60 backdrop-blur-sm text-[#1F2A22] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#2C3A2F] group-hover:text-white group-hover:border-[#2C3A2F]">
                      <Users className="w-4 h-4" />
                    </span>
                    <span className="hidden sm:block leading-snug">
                      <span className="block text-xs font-semibold text-[#1B221D]">
                        Happy Clients
                      </span>
                      <span className="block text-[11px] text-[#455049] tabular-nums">
                        1,200+
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Lower-Right Wide Glass Terrarium Feature Card */}
              <div className="flex justify-start lg:justify-end">
                <button
                  onClick={() => {
                    const giftItem = PRODUCTS.find((p) => p.slug === 'plant-gifts');
                    if (giftItem) onSelectItem(giftItem);
                    else onNavigate('home', 'products');
                  }}
                  className="group relative w-full sm:w-[410px] lg:w-[420px] xl:w-[450px] min-h-[205px] rounded-[28px] border-[3px] border-white overflow-hidden shadow-[0_20px_46px_rgba(24,33,26,0.16)] bg-[#F5F4F0] text-left cursor-pointer"
                >
                  <img
                    src={heroCardTerrarium}
                    alt="Handcrafted glass botanical terrarium with moss and ferns"
                    className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Soft off-white fade for left text zone while keeping the glass terrarium crisp on the right */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#F6F5F1] via-[#F6F5F1]/82 via-[42%] to-transparent"
                  />

                  <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between min-h-[205px]">
                    <div className="max-w-[190px]">
                      <span className="block text-[11px] font-semibold text-[#163B2A] mb-1">
                        Featured
                      </span>
                      <h2
                        className="text-[28px] sm:text-[31px] font-normal text-[#1B221D] leading-[1.03]"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        Natural
                        <br />
                        Terrariums
                      </h2>
                      <p className="mt-2.5 text-xs text-[#434E47] leading-relaxed">
                        Create your own living green ecosystem for homes &amp; gifting.
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B221D] group-hover:text-[#D95A22] transition-colors">
                        Discover
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="w-10 h-10 rounded-full bg-white/95 border border-[#E6E5DF] text-[#1B221D] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile compact stat labels (visible only below sm where icon text collapses) */}
          <div className="sm:hidden mt-6 grid grid-cols-3 gap-2 text-center bg-white/75 backdrop-blur-sm border border-white/80 rounded-2xl p-3">
            <div>
              <span className="block text-sm font-bold text-[#1B221D] tabular-nums">10+</span>
              <span className="block text-[10px] text-[#455049]">Categories</span>
            </div>
            <div className="border-x border-[#E2E4DC]">
              <span className="block text-sm font-bold text-[#1B221D] tabular-nums">1,350+</span>
              <span className="block text-[10px] text-[#455049]">Projects</span>
            </div>
            <div>
              <span className="block text-sm font-bold text-[#1B221D] tabular-nums">1,200+</span>
              <span className="block text-[10px] text-[#455049]">Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US / OUR STORY */}
      <section
        id="about"
        className="scroll-mt-24 bg-[#F4F2ED] border-b border-[#DEDDD5] py-20 sm:py-24"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-3 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>Our Story &middot; Powered by {BRAND.parent}</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em] leading-[1.08] mb-6 text-balance">
                Thoughtful landscapes built on soil science and sustainable supply.
              </h2>
              <p className="text-[15px] text-[#434E47] leading-relaxed mb-4">
                Founded in {BRAND.established} as the design-and-execution arm of {BRAND.parent}, {BRAND.name} began with a straightforward conviction: lasting outdoor spaces require healthy roots, disciplined irrigation, and honest materials—not short-lived decorative planting.
              </p>
              <p className="text-[15px] text-[#434E47] leading-relaxed mb-6">
                Our mission is to unite architectural landscape design, organic soil nutrition, and community-conscious horticulture under one roof. From private courtyard renovations to exporting low-EC cocopeat blocks globally, every batch and blueprint prioritizes water efficiency, zero-waste processing, and chemical-free soil regeneration.
              </p>

              {storyExpanded && (
                <div className="space-y-3 text-sm text-[#434E47] leading-relaxed pb-6 mb-6 border-b border-[#DCDAD2]">
                  <p>
                    <strong className="text-[#1B221D]">Sustainability Commitment:</strong> 100% of our cocopeat and grow-slab media repurposes regional coconut husk byproducts that would otherwise remain agricultural waste. Our water-saving drip layouts cut landscape consumption by 35–45%, and our retail nurseries prioritize biodegradable organic inputs over harsh synthetic salts.
                  </p>
                  <p>
                    <strong className="text-[#1B221D]">End-to-End Accountability:</strong> With an in-house design studio, shade-net nursery, retail garden center, and Pollachi export processing park, clients work directly with growers and engineers—eliminating middlemen and inconsistent quality.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-5">
                <button
                  onClick={() => setStoryExpanded((prev) => !prev)}
                  className="group inline-flex items-center rounded-full border border-[#2C3A2F]/35 bg-white/70 hover:bg-white p-1 transition-all cursor-pointer shadow-[0_6px_18px_rgba(27,34,29,0.05)]"
                >
                  <span className="inline-flex items-center px-6 h-10 rounded-full bg-[#2C3A2F] group-hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors whitespace-nowrap">
                    {storyExpanded ? 'Show Less' : 'Read Our Story'}
                  </span>
                  <span className="inline-flex items-center justify-center w-9 h-9 text-[#1B221D] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className={`w-4 h-4 transition-transform ${storyExpanded ? '-rotate-90' : ''}`} />
                  </span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C3A2F] hover:text-[#D95A22] transition-colors cursor-pointer"
                >
                  Visit Our Studio &amp; Nursery
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-[340px] lg:h-full min-h-[380px] rounded-[28px] overflow-hidden border-[3px] border-white bg-[#E8E6DF] shadow-[0_20px_44px_rgba(24,33,26,0.12)]">
                <SafeImage
                  src={BRAND.aboutImage}
                  alt="Terraced residential garden featuring Japanese maple and lush evergreen layering"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3. KEY STATS BAR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-12 border-t border-[#DCDAD2]">
            {KEY_STATS.map((stat, idx) => (
              <div
                key={stat.unit}
                className="bg-white/85 backdrop-blur-sm border-[2px] border-white rounded-[24px] p-6 flex flex-col justify-between min-h-[152px] shadow-[0_10px_26px_rgba(24,33,26,0.05)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-editorial text-4xl sm:text-[42px] text-[#1B221D] tracking-tight tabular-nums leading-none">
                      {stat.value}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4A5A4E]">
                      {stat.unit}
                    </span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full mt-2 ${
                      idx === 1 || idx === 3 ? 'bg-[#D95A22]' : 'bg-[#2C3A2F]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-[#505A53] leading-relaxed mt-5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES & PRODUCT SHOWCASE (Warm Stone Botanical Gallery) */}
      <section id="services" className="scroll-mt-20 bg-[#E9E7E0] text-[#1B221D] py-20 sm:py-24 border-b border-[#D8D6CD]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-3 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>Services &amp; Catalog</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em] leading-[1.08] text-balance">
                Complete outdoor engineering and nursery supply under one roof.
              </h2>
            </div>

            {/* EcoHaven Pill Filter Tabs */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/60 border border-[#D4D3CA] self-start shadow-[inset_0_1px_2px_rgba(27,34,29,0.03)]">
              {(
                [
                  { id: 'all', label: 'All (14)' },
                  { id: 'services', label: 'Services (5)' },
                  { id: 'products', label: 'Products (9)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCatalogView(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    catalogView === tab.id
                      ? 'bg-[#2C3A2F] text-white shadow-sm'
                      : 'text-[#3B473F] hover:text-[#1B221D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          {(catalogView === 'all' || catalogView === 'services') && (
            <div className="mb-16">
              <div className="flex items-center justify-between border-b border-[#D5D3CA] pb-3 mb-7">
                <h3 className="font-editorial text-2xl font-normal text-[#1B221D]">
                  01. Landscaping &amp; Turnkey Services
                </h3>
                <span className="text-xs font-medium text-[#505A53] tabular-nums">5 specialized disciplines</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((service) => {
                  const Icon = iconMap[service.iconName] || Sprout;
                  return (
                    <article
                      key={service.id}
                      className="group bg-white rounded-[28px] border-[3px] border-white overflow-hidden flex flex-col shadow-[0_14px_34px_rgba(24,33,26,0.07)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <button
                        onClick={() => onSelectItem(service)}
                        className="relative h-56 overflow-hidden bg-[#E5E3DC] text-left cursor-pointer rounded-t-[24px]"
                      >
                        <SafeImage
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-full border border-white/80 bg-white/85 backdrop-blur-sm text-[#2C3A2F] flex items-center justify-center shadow-sm">
                          <Icon className="w-4 h-4" />
                        </div>
                      </button>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="text-[11px] font-medium text-[#5A655D] mb-1.5">
                          {service.category} · {service.leadTime}
                        </div>
                        <h4 className="font-editorial text-[24px] font-normal text-[#1B221D] leading-snug mb-2">
                          <button
                            onClick={() => onSelectItem(service)}
                            className="text-left hover:text-[#2C3A2F] transition-colors cursor-pointer"
                          >
                            {service.name}
                          </button>
                        </h4>
                        <p className="text-sm text-[#505A53] leading-relaxed mb-5 flex-1">
                          {service.shortDesc}
                        </p>
                        <div className="flex items-center gap-2.5 pt-4 border-t border-[#ECEBE5]">
                          <button
                            onClick={() => onSelectItem(service)}
                            className="flex-1 h-10 px-3 rounded-full border border-[#D4D5CC] hover:border-[#2C3A2F] text-[#1B221D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Read More
                          </button>
                          <button
                            onClick={() => onOpenEstimate(service.name)}
                            className="flex-1 h-10 px-3 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Products Grid */}
          {(catalogView === 'all' || catalogView === 'products') && (
            <div id="products" className="scroll-mt-24">
              <div className="flex items-center justify-between border-b border-[#D5D3CA] pb-3 mb-7">
                <h3 className="font-editorial text-2xl font-normal text-[#1B221D]">
                  02. Garden Supplies &amp; Export Products
                </h3>
                <span className="text-xs font-medium text-[#505A53] tabular-nums">9 product lines</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map((product) => {
                  const Icon = iconMap[product.iconName] || Leaf;
                  return (
                    <article
                      key={product.id}
                      className="group bg-[#F7F6F2] hover:bg-white border-[3px] border-white rounded-[28px] overflow-hidden flex flex-col shadow-[0_12px_30px_rgba(24,33,26,0.06)] transition-all duration-300 hover:-translate-y-1"
                    >
                      <button
                        onClick={() => onSelectItem(product)}
                        className="relative h-48 overflow-hidden bg-[#E5E3DC] text-left cursor-pointer rounded-t-[24px]"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3.5 left-3.5 w-9 h-9 rounded-full border border-white/80 bg-white/85 backdrop-blur-sm text-[#2C3A2F] flex items-center justify-center shadow-sm">
                          <Icon className="w-4 h-4" />
                        </div>
                      </button>

                      <div className="p-5 flex-1 flex flex-col">
                        <div className="text-[11px] font-medium text-[#5A655D] mb-1">
                          {product.category}
                        </div>
                        <h4 className="font-editorial text-[22px] font-normal text-[#1B221D] leading-snug mb-2">
                          <button
                            onClick={() => onSelectItem(product)}
                            className="text-left hover:text-[#D95A22] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h4>
                        <p className="text-xs text-[#505A53] leading-relaxed mb-5 flex-1">
                          {product.shortDesc}
                        </p>
                        <div className="flex items-center gap-2.5 pt-3.5 border-t border-[#E6E4DD]">
                          <button
                            onClick={() => onSelectItem(product)}
                            className="flex-1 h-9 px-3 rounded-full border border-[#D4D5CC] hover:border-[#2C3A2F] text-[#1B221D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Read More
                          </button>
                          <button
                            onClick={() => onOpenEstimate(product.name)}
                            className="flex-1 h-9 px-3 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. INTERACTIVE QUICK ESTIMATE WIDGET */}
      <section id="estimate" className="scroll-mt-24 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-16">
        <div className="bg-white border-[3px] border-white rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-[0_22px_50px_rgba(24,33,26,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
                Quick Estimate
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#1B221D] tracking-[-0.015em] leading-[1.12] mb-2.5">
                Start your project with a tailored quote.
              </h2>
              <p className="text-sm text-[#505A53] leading-relaxed">
                Select any service or product line and share your contact details. A technical advisor replies within one working day.
              </p>
            </div>

            <div className="lg:col-span-8">
              {estRef ? (
                <div className="bg-[#F4F2ED] border border-[#DEDDD5] rounded-[24px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2C3A2F] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#1B221D]">
                        Estimate Request Received ({estRef})
                      </h3>
                      <p className="text-xs text-[#4A5A4E] mt-1">
                        We have recorded your enquiry for <strong>{estItem}</strong> and will reach out to {estEmail}.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setEstRef(null);
                      setEstName('');
                      setEstPhone('');
                      setEstEmail('');
                    }}
                    className="px-4 py-2 rounded-full bg-white border border-[#D4D5CC] text-xs font-semibold text-[#1B221D] hover:border-[#2C3A2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickEstimate} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label htmlFor="quick-item" className="block text-[11px] font-semibold text-[#4A5A4E] mb-1">
                        Product or Service
                      </label>
                      <select
                        id="quick-item"
                        value={estItem}
                        onChange={(e) => setEstItem(e.target.value)}
                        className="w-full h-11 px-3 rounded-xl border border-[#D8D7CE] bg-[#F7F6F2] text-sm text-[#1B221D] focus:outline-none focus:border-[#2C3A2F]"
                      >
                        <optgroup label="Services">
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Products">
                          {PRODUCTS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="quick-name" className="block text-[11px] font-semibold text-[#4A5A4E] mb-1">
                        Full Name
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        value={estName}
                        onChange={(e) => setEstName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm text-[#1B221D] placeholder:text-[#7D867F] focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>

                    <div>
                      <label htmlFor="quick-phone" className="block text-[11px] font-semibold text-[#4A5A4E] mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="quick-phone"
                        type="tel"
                        value={estPhone}
                        onChange={(e) => setEstPhone(e.target.value)}
                        placeholder="+91 98422 00000"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm text-[#1B221D] placeholder:text-[#7D867F] focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>

                    <div>
                      <label htmlFor="quick-email" className="block text-[11px] font-semibold text-[#4A5A4E] mb-1">
                        Email Address
                      </label>
                      <input
                        id="quick-email"
                        type="email"
                        value={estEmail}
                        onChange={(e) => setEstEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm text-[#1B221D] placeholder:text-[#7D867F] focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                  </div>

                  {estError && (
                    <p className="text-xs font-medium text-[#B33915]">{estError}</p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[#505A53]">
                      No obligation · Direct response from our design &amp; export desk.
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex items-center rounded-full border border-[#2C3A2F]/35 bg-[#F4F2ED] hover:bg-[#EAE8E1] p-1 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="inline-flex items-center px-6 h-10 rounded-full bg-[#2C3A2F] group-hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors">
                        Get Estimate
                      </span>
                      <span className="inline-flex items-center justify-center w-9 h-9 text-[#1B221D] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROJECTS PORTFOLIO PREVIEW */}
      <section id="projects" className="scroll-mt-24 py-16 sm:py-22 bg-[#F4F2ED]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>Our Projects</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em]">
                Spaces designed to endure.
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-white/75 border border-[#DAD9D0] overflow-x-auto no-scrollbar">
              {PROJECT_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setProjectFilter(tab);
                    setVisibleProjects(6);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === tab
                      ? 'bg-[#2C3A2F] text-white shadow-sm'
                      : 'text-[#3C4740] hover:text-[#1B221D]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shownProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white border-[3px] border-white rounded-[28px] overflow-hidden flex flex-col shadow-[0_14px_34px_rgba(24,33,26,0.07)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-60 overflow-hidden bg-[#E5E3DC] rounded-t-[24px]">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-[11px] font-medium text-[#5A655D] mb-1.5 tabular-nums">
                    {project.category} · {project.location} · {project.year}
                  </div>
                  <h3 className="font-editorial text-[24px] font-normal text-[#1B221D] leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#505A53] leading-relaxed mb-4 flex-1">
                    {project.summary}
                  </p>
                  <div className="flex items-center justify-between pt-3.5 border-t border-[#ECEBE5] text-xs">
                    <span className="font-medium text-[#4A5A4E] tabular-nums">
                      Area: {project.area}
                    </span>
                    <button
                      onClick={() => onOpenEstimate(`${project.category} — Similar to ${project.title}`)}
                      className="font-semibold text-[#2C3A2F] hover:text-[#D95A22] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      Enquire
                      <span className="w-7 h-7 rounded-full border border-[#D4D5CC] inline-flex items-center justify-center ml-1 group-hover:bg-[#2C3A2F] group-hover:text-white group-hover:border-[#2C3A2F] transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visibleProjects < filteredProjects.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisibleProjects((v) => v + 4)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D4D5CC] hover:border-[#2C3A2F] text-[#1B221D] text-sm font-semibold transition-colors cursor-pointer"
              >
                Load More Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 7. MEET OUR TEAM */}
      <section className="bg-[#E9E7E0] border-y border-[#D8D6CD] py-16 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-11">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2 inline-flex items-center gap-2">
              <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
              <span>Meet Our Team</span>
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em] mb-3">
              Architects, horticulturists, and export specialists.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#505A53] leading-relaxed">
              Every project and container shipment is overseen directly by experienced department heads accountable from concept sketch through handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white border-[2px] border-white rounded-[26px] p-6 flex flex-col justify-between shadow-[0_12px_28px_rgba(24,33,26,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-full font-display font-bold text-base flex items-center justify-center ${member.accentBg}`}
                    >
                      {member.initials}
                    </div>
                    <span className="text-[11px] font-medium text-[#5A655D]">
                      {member.department}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-normal text-[#1B221D]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#2C3A2F] mb-3 mt-0.5">
                    {member.role}
                  </div>
                  <p className="text-xs text-[#505A53] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#ECEBE5] flex items-center gap-1.5 text-[11px] font-medium text-[#4A5A4E] tabular-nums">
                  <Award className="w-3.5 h-3.5 text-[#D95A22]" />
                  {member.experience}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section id="testimonials" className="scroll-mt-24 py-16 sm:py-22 bg-[#F4F2ED]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>Client Testimonials</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em]">
                Trusted by estates, campuses, and global importers.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('exports')}
              className="text-sm font-semibold text-[#2C3A2F] hover:text-[#D95A22] inline-flex items-center gap-1.5 self-start cursor-pointer transition-colors"
            >
              View Export Capabilities
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border-[2px] border-white rounded-[28px] p-7 flex flex-col justify-between shadow-[0_12px_30px_rgba(24,33,26,0.06)]"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A655D] mb-4">
                    {item.projectType}
                  </div>
                  <blockquote className="font-editorial text-lg text-[#1B221D] leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-[#ECEBE5]">
                  <div className="w-10 h-10 rounded-full bg-[#E8E6DF] text-[#2C3A2F] font-display font-bold text-xs flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#1B221D] truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#505A53] truncate">
                      {item.title}, {item.organization}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS & BLOG SECTION */}
      <section id="blog" className="scroll-mt-24 bg-[#EAE8E1] border-t border-[#D8D6CD] py-16 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2 inline-flex items-center gap-2">
                <Leaf className="w-3.5 h-3.5 text-[#D95A22]" />
                <span>Insights &amp; Blog</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em]">
                Practical guides from the field.
              </h2>
            </div>

            {/* Pagination controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBlogPage((p) => Math.max(1, p - 1))}
                disabled={blogPage === 1}
                aria-label="Previous articles page"
                className="w-10 h-10 rounded-full border border-[#C8CBC2] bg-white/75 flex items-center justify-center text-[#1B221D] disabled:opacity-40 hover:border-[#2C3A2F] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalBlogPages }, (_, idx) => idx + 1).map(
                (num) => (
                  <button
                    key={num}
                    onClick={() => setBlogPage(num)}
                    className={`w-10 h-10 rounded-full text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      blogPage === num
                        ? 'bg-[#2C3A2F] text-white'
                        : 'border border-[#C8CBC2] bg-white/75 text-[#37423D] hover:border-[#2C3A2F]'
                    }`}
                  >
                    {num}
                  </button>
                )
              )}
              <button
                onClick={() => setBlogPage((p) => Math.min(totalBlogPages, p + 1))}
                disabled={blogPage === totalBlogPages}
                aria-label="Next articles page"
                className="w-10 h-10 rounded-full border border-[#C8CBC2] bg-white/75 flex items-center justify-center text-[#1B221D] disabled:opacity-40 hover:border-[#2C3A2F] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayedArticles.map((article, idx) => {
              const editorialTones = [
                'bg-[#2C3A2F] text-white',
                'bg-[#3F5143] text-white',
                'bg-[#242D26] text-white',
              ];
              const toneClass = editorialTones[idx % editorialTones.length];
              return (
                <article
                  key={article.id}
                  className="group bg-white border-[3px] border-white rounded-[28px] overflow-hidden flex flex-col shadow-[0_14px_34px_rgba(24,33,26,0.07)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <button
                    onClick={() => onOpenArticle(article)}
                    className="h-52 overflow-hidden bg-[#E5E3DC] cursor-pointer text-left w-full rounded-t-[24px]"
                  >
                    {article.image ? (
                      <SafeImage
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div
                        className={`w-full h-full p-6 flex flex-col justify-between ${toneClass}`}
                      >
                        <div className="flex items-center justify-between text-xs text-white/75">
                          <span>{article.category}</span>
                          <span className="tabular-nums">{article.readTime}</span>
                        </div>
                        <div className="flex items-end justify-between gap-4">
                          <span className="font-editorial text-2xl leading-snug line-clamp-2">
                            Field Guide &middot; {article.date}
                          </span>
                          <Leaf className="w-7 h-7 text-[#F08A5B] shrink-0" strokeWidth={1.6} />
                        </div>
                      </div>
                    )}
                  </button>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-[11px] font-medium text-[#5A655D] mb-2 tabular-nums">
                      {article.category} · {article.date} · {article.readTime}
                    </div>
                    <h3 className="font-editorial text-2xl font-normal text-[#1B221D] leading-snug mb-2">
                      <button
                        onClick={() => onOpenArticle(article)}
                        className="text-left hover:text-[#2C3A2F] transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#505A53] leading-relaxed mb-5 flex-1">
                      {article.excerpt}
                    </p>
                    <button
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#2C3A2F] hover:text-[#D95A22] transition-colors self-start cursor-pointer"
                    >
                      Read Article
                      <span className="w-7 h-7 rounded-full border border-[#D4D5CC] inline-flex items-center justify-center group-hover:bg-[#2C3A2F] group-hover:text-white group-hover:border-[#2C3A2F] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
