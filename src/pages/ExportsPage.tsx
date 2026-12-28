import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Mail,
  PackageCheck,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import {
  BRAND,
  EXPORT_DESTINATIONS,
  EXPORT_SPECS,
} from '../data/catalog';

export function ExportsPage() {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [productInterest, setProductInterest] = useState('5 kg Cocopeat Block (Low EC)');
  const [volume, setVolume] = useState('1 × 40ft High Cube Container');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contactName.trim() || !email.trim() || !country.trim()) {
      setError('Please fill in company name, contact name, email, and destination country.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    setError('');
    const refId = `EXP-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('unigrow_enquiries') || '[]');
      existing.unshift({
        refId,
        type: 'export_b2b',
        company: company.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        country: country.trim(),
        productInterest,
        volume,
        requirements: requirements.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('unigrow_enquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
    setSubmittedRef(refId);
  };

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative bg-[#EAE8E1] border-b border-[#D8D6CD] text-[#1B221D] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(44,58,47,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(44,58,47,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-3">
              {BRAND.parent} Global Agricultural Exports
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.015em] leading-[1.06] mb-5 text-balance">
              Reliable container-load coir &amp; organic supply worldwide.
            </h1>
            <p className="text-base sm:text-lg text-[#434E47] leading-relaxed mb-8 max-w-xl">
              Direct from our Pollachi processing park to ports across Europe, the Middle East, North America, and Asia-Pacific—backed by lab-verified EC, moisture control, and ISPM-15 palletization.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#bulk-inquiry"
                className="group inline-flex items-center rounded-full border border-[#2C3A2F]/35 bg-white/70 hover:bg-white p-1 transition-all"
              >
                <span className="inline-flex items-center px-6 h-10 rounded-full bg-[#2C3A2F] group-hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors">
                  Request Export Quote
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 text-[#1B221D] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href={`mailto:${BRAND.exportEmail}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 hover:bg-white border border-[#D4D5CC] text-[#1B221D] text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D95A22]" />
                {BRAND.exportEmail}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { value: '12+', label: 'Export Destination Markets' },
              { value: '26 MT', label: 'Max 40ft HC Load Capacity' },
              { value: '< 0.5', label: 'Low-EC mS/cm Verified' },
              { value: 'ISPM-15', label: 'Heat-Treated Palletization' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/90 border-[2px] border-white rounded-[24px] p-5 shadow-[0_12px_28px_rgba(24,33,26,0.06)]"
              >
                <div className="font-editorial text-3xl sm:text-[36px] text-[#1B221D] tabular-nums mb-1 leading-none">
                  {stat.value}
                </div>
                <div className="text-xs text-[#505A53] leading-snug mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Warehouse */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {[
            {
              icon: ShieldCheck,
              title: 'Lab-Tested Low EC',
              desc: 'Every lot verified below 0.5 mS/cm with balanced 5.5–6.5 pH and sand screening before compression.',
            },
            {
              icon: PackageCheck,
              title: 'ISPM-15 Palletization',
              desc: 'Heat-treated wooden pallets, corner boards, UV stretch wrap, and container desiccants included.',
            },
            {
              icon: FileCheck2,
              title: 'Full Export Paperwork',
              desc: 'Certificates of Origin, Phytosanitary, Fumigation, COA lab sheets, and bill-of-lading coordination.',
            },
            {
              icon: Ship,
              title: 'Dual Port Access',
              desc: 'Rapid road haulage to Tuticorin (V.O.C.) and Cochin seaports for dependable FCL & LCL sailing schedules.',
            },
          ].map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="bg-white border-[2px] border-white rounded-[26px] p-6 shadow-[0_12px_28px_rgba(24,33,26,0.06)]"
              >
                <div className="w-11 h-11 rounded-full border border-[#C6C9C1] bg-[#F4F2ED] text-[#2C3A2F] flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="font-editorial text-xl font-normal text-[#1B221D] mb-2">
                  {cap.title}
                </h2>
                <p className="text-sm text-[#505A53] leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Destinations Grid */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
              International Destinations
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em]">
              Exporting to 12+ countries across four key trade regions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPORT_DESTINATIONS.map((dest) => (
              <div
                key={dest.region}
                className="bg-white border-[2px] border-white rounded-[26px] p-6 flex flex-col justify-between shadow-[0_12px_28px_rgba(24,33,26,0.06)]"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#1B221D] font-editorial text-2xl mb-3">
                    <Globe2 className="w-4 h-4 text-[#D95A22]" />
                    {dest.region}
                  </div>
                  <ul className="space-y-1 text-sm text-[#38433C] mb-4">
                    {dest.countries.map((countryName) => (
                      <li key={countryName}>{countryName}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-[#ECEBE5] space-y-1.5 text-xs">
                  <div className="text-[#505A53]">
                    <strong className="text-[#1B221D]">Focus:</strong> {dest.primaryProducts}
                  </div>
                  <div className="text-[#2C3A2F] font-medium tabular-nums">
                    Transit: {dest.transitWindow}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packaging & Container Load Specifications Table */}
        <div className="bg-white border-[3px] border-white rounded-[28px] overflow-hidden shadow-[0_14px_34px_rgba(24,33,26,0.07)]">
          <div className="px-6 py-5 border-b border-[#ECEBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl font-normal text-[#1B221D]">
                Packaging &amp; Container Loading Specifications
              </h2>
              <p className="text-xs text-[#505A53] mt-0.5">
                Processed at Plot 14, SIDCO Agricultural Park, Pollachi Main Road, Coimbatore
              </p>
            </div>
            <span className="text-xs font-semibold text-[#2C3A2F]">
              FOB · CIF · CFR Terms Available
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F4F2ED] text-xs font-semibold text-[#4A5A4E]">
                <tr>
                  <th className="px-6 py-3.5">Export Product</th>
                  <th className="px-6 py-3.5">Standard Format</th>
                  <th className="px-6 py-3.5">Specification</th>
                  <th className="px-6 py-3.5">40ft HC Capacity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEBE5]">
                {EXPORT_SPECS.map((row) => (
                  <tr key={row.product} className="hover:bg-[#F7F6F2]">
                    <td className="px-6 py-4 font-semibold text-[#1B221D]">
                      {row.product}
                    </td>
                    <td className="px-6 py-4 text-[#505A53] tabular-nums">
                      {row.format}
                    </td>
                    <td className="px-6 py-4 text-[#505A53] tabular-nums">
                      {row.ec}
                    </td>
                    <td className="px-6 py-4 font-medium text-[#2C3A2F] tabular-nums">
                      {row.load40hc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* B2B Bulk Export Inquiry Form */}
      <section id="bulk-inquiry" className="scroll-mt-24 bg-[#E9E7E0] border-t border-[#D8D6CD] py-16 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
                B2B Trade Desk
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#1B221D] tracking-[-0.015em] mb-4">
                Request a bulk export quotation.
              </h2>
              <p className="text-sm text-[#434E47] leading-relaxed mb-6">
                Share your product specification, target EC/buffering grade, destination port, and order frequency. Our export desk prepares proforma quotes and COA samples within 24–48 business hours.
              </p>
              <div className="space-y-2.5 text-sm text-[#434E47]">
                <p>
                  <strong className="text-[#1B221D]">Export Desk:</strong> {BRAND.exportEmail}
                </p>
                <p className="tabular-nums">
                  <strong className="text-[#1B221D]">Direct Line:</strong> +91 98422 41892
                </p>
                <p>
                  <strong className="text-[#1B221D]">Warehouse:</strong> Pollachi Main Road, Coimbatore, TN
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border-[3px] border-white text-[#1B221D] rounded-[28px] p-6 sm:p-8 shadow-[0_18px_42px_rgba(24,33,26,0.08)]">
              {submittedRef ? (
                <div className="py-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#F4F2ED] text-[#2C3A2F] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-editorial text-2xl font-normal mb-2">
                    Export Enquiry Submitted
                  </h3>
                  <p className="text-sm text-[#505A53] max-w-md mx-auto mb-4">
                    Thank you, {contactName}. Our international trade desk received your RFQ for{' '}
                    <strong>{productInterest}</strong> ({volume}) to {country}.
                  </p>
                  <p className="text-xs font-semibold text-[#2C3A2F] mb-6 tabular-nums">
                    RFQ Reference: {submittedRef}
                  </p>
                  <button
                    onClick={() => {
                      setSubmittedRef(null);
                      setCompany('');
                      setContactName('');
                      setEmail('');
                      setCountry('');
                      setRequirements('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#2C3A2F] text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Another RFQ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="exp-company" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Company / Importer Name *
                      </label>
                      <input
                        id="exp-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g., NordGrow Horticulture AB"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="exp-contact" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Contact Person *
                      </label>
                      <input
                        id="exp-contact"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="exp-email" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="exp-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="exp-country" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Destination Country / Port *
                      </label>
                      <input
                        id="exp-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g., Netherlands / Rotterdam"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="exp-product" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Product Line
                      </label>
                      <select
                        id="exp-product"
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#F7F6F2] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      >
                        {EXPORT_SPECS.map((s) => (
                          <option key={s.product} value={s.product}>
                            {s.product}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="exp-volume" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Estimated Volume
                      </label>
                      <select
                        id="exp-volume"
                        value={volume}
                        onChange={(e) => setVolume(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#F7F6F2] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      >
                        <option>LCL Trial Shipment (2 – 10 MT)</option>
                        <option>1 × 20ft FCL Container</option>
                        <option>1 × 40ft High Cube Container</option>
                        <option>Quarterly Contract (3+ Containers)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="exp-req" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                      Custom Specs, Private Label or Incoterm Notes
                    </label>
                    <textarea
                      id="exp-req"
                      rows={3}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Specify buffering grade, chip/pith ratio, pallet vs floor loading, or retail sleeve printing."
                      className="w-full p-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F] resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#B33915] bg-[#FDF1EC] border border-[#F5CEC0] px-3 py-2 rounded-lg">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-11 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Bulk Export RFQ
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
