import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND,
  CATALOG_ITEMS,
  CatalogItem,
  PageRoute,
} from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

interface DetailPageProps {
  item: CatalogItem;
  onSelectItem: (item: CatalogItem) => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenEstimate: (preselectName?: string) => void;
}

export function DetailPage({
  item,
  onSelectItem,
  onNavigate,
  onOpenEstimate,
}: DetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedItems = item.relatedIds
    .map((id) => CATALOG_ITEMS.find((entry) => entry.id === id))
    .filter((entry): entry is CatalogItem => Boolean(entry));

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative bg-[#1F2821] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F2821] via-[#1F2821]/85 to-[#1F2821]/40" />
        </div>

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <button
            onClick={() =>
              onNavigate('home', item.type === 'service' ? 'services' : 'products')
            }
            className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white mb-6 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {item.type === 'service' ? 'Services' : 'Products'} Catalog
          </button>

          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8C2BA] mb-3">
              {item.type === 'service' ? 'Service Specification' : 'Product Specification'} · {item.category}
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.015em] leading-[1.06] mb-5 text-balance">
              {item.name}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8">
              {item.shortDesc}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenEstimate(item.name)}
                className="group inline-flex items-center rounded-full border border-white/30 bg-white/10 hover:bg-white/20 p-1 transition-all cursor-pointer"
              >
                <span className="inline-flex items-center px-6 h-10 rounded-full bg-white text-[#1F2821] text-xs font-semibold">
                  Enquire Now
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <a
                href={`${BRAND.whatsappHref}?text=${encodeURIComponent(
                  `Hello UNIGROW, I would like details and a quote for ${item.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#7FD99B]" />
                WhatsApp Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Specs */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#F4F2ED]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">Overview</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em] mb-5">
              Engineered for longevity and dependable results.
            </h2>
            <p className="text-[15px] text-[#434E47] leading-relaxed mb-6">
              {item.overview}
            </p>

            <div className="space-y-2.5 mb-8">
              {item.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#1B221D]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E5E3DC] text-[#2C3A2F] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border-[3px] border-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_34px_rgba(24,33,26,0.07)]">
              <h3 className="font-editorial text-xl font-normal text-[#1B221D] pb-3 mb-4 border-b border-[#ECEBE5]">
                Quick Specifications
              </h3>
              <dl className="divide-y divide-[#ECEBE5] text-sm">
                <div className="py-3 flex items-start justify-between gap-4">
                  <dt className="text-[#505A53]">Typical Timeline</dt>
                  <dd className="font-semibold text-[#1B221D] text-right tabular-nums">
                    {item.leadTime}
                  </dd>
                </div>
                {item.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 flex items-start justify-between gap-4"
                  >
                    <dt className="text-[#505A53]">{spec.label}</dt>
                    <dd className="font-semibold text-[#1B221D] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <button
                onClick={() => onOpenEstimate(item.name)}
                className="w-full mt-5 h-11 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Request Itemized Quote
              </button>
            </div>
          </div>
        </div>

        {/* 4 Key Benefit Cards */}
        <div className="mt-16 pt-14 border-t border-[#DCDAD2]">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
              Key Benefits
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em]">
              Why clients specify Unigrow {item.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {item.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="bg-white border-[2px] border-white rounded-[26px] p-6 flex flex-col shadow-[0_12px_28px_rgba(24,33,26,0.06)]"
              >
                <div className="font-editorial text-lg text-[#D95A22] tabular-nums mb-3">
                  0{idx + 1}.
                </div>
                <h3 className="font-editorial text-xl font-normal text-[#1B221D] mb-2 leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#505A53] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#E9E7E0] border-y border-[#D8D6CD] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
              Consultation &amp; Aftercare
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E4E2DA] border-[3px] border-white rounded-[28px] overflow-hidden bg-white shadow-[0_12px_30px_rgba(24,33,26,0.06)]">
            {item.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="bg-white">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left font-display font-semibold text-sm sm:text-[15px] text-[#1B221D] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4A5A4E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D95A22]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#505A53] leading-relaxed border-t border-[#ECEBE5] pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Products / Services */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-1.5">
              Complementary Solutions
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em]">
              Related Products &amp; Services
            </h2>
          </div>
          <button
            onClick={() => onOpenEstimate(item.name)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors self-start cursor-pointer"
          >
            Enquire Now
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedItems.map((rel) => (
            <article
              key={rel.id}
              className="group bg-white border-[3px] border-white rounded-[28px] overflow-hidden flex flex-col shadow-[0_12px_30px_rgba(24,33,26,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <button
                onClick={() => onSelectItem(rel)}
                className="h-48 overflow-hidden bg-[#E5E3DC] cursor-pointer text-left rounded-t-[24px]"
              >
                <SafeImage
                  src={rel.image}
                  alt={rel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-[11px] font-medium text-[#5A655D] mb-1">
                  {rel.type === 'service' ? 'Service' : 'Product'} · {rel.category}
                </div>
                <h3 className="font-editorial text-xl font-normal text-[#1B221D] mb-1.5">
                  <button
                    onClick={() => onSelectItem(rel)}
                    className="text-left hover:text-[#2C3A2F] transition-colors cursor-pointer"
                  >
                    {rel.name}
                  </button>
                </h3>
                <p className="text-xs text-[#505A53] leading-relaxed mb-4 flex-1">
                  {rel.shortDesc}
                </p>
                <button
                  onClick={() => onSelectItem(rel)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C3A2F] hover:text-[#D95A22] transition-colors self-start cursor-pointer"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
