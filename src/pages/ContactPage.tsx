import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  BRAND,
  PRODUCTS,
  SERVICES,
} from '../data/catalog';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Landscape Design Consultation');
  const [locationPref, setLocationPref] = useState(BRANCH_LOCATIONS[0].name);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all required fields including your enquiry message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const refId = `CNT-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('unigrow_enquiries') || '[]');
      existing.unshift({
        refId,
        type: 'contact_form',
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        department,
        locationPref,
        message: message.trim(),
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
      {/* Header Band */}
      <section className="bg-[#EAE8E1] border-b border-[#D8D6CD] text-[#1B221D] py-16 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2.5">
              Contact {BRAND.name} ({BRAND.parent})
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.015em] leading-[1.06] mb-4">
              Visit our studio, nursery, or export facility.
            </h1>
            <p className="text-base text-[#434E47] leading-relaxed">
              Reach out directly to our Race Course design studio, Peelamedu retail garden center, or Pollachi export warehouse for immediate phone and WhatsApp support.
            </p>
          </div>
        </div>
      </section>

      {/* Multi-location Cards */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {BRANCH_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="bg-white border-[3px] border-white rounded-[28px] p-6 flex flex-col justify-between shadow-[0_14px_34px_rgba(24,33,26,0.07)]"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D95A22] mb-1.5">
                  {loc.label}
                </div>
                <h2 className="font-editorial text-2xl font-normal text-[#1B221D] mb-3">
                  {loc.name}
                </h2>
                <div className="space-y-3 text-sm text-[#434E47] mb-5">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#2C3A2F] mt-0.5 shrink-0" />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#2C3A2F] mt-0.5 shrink-0" />
                    <span className="tabular-nums">{loc.hours}</span>
                  </div>
                  <a
                    href={`mailto:${loc.email}`}
                    className="flex items-start gap-2.5 hover:text-[#2C3A2F] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#2C3A2F] mt-0.5 shrink-0" />
                    <span>{loc.email}</span>
                  </a>
                </div>
                <p className="text-xs text-[#505A53] leading-relaxed pb-5 mb-5 border-b border-[#ECEBE5]">
                  {loc.notes}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-xs font-semibold transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Now
                </a>
                <a
                  href={loc.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-full border border-[#D4D5CC] hover:border-[#2C3A2F] text-[#1B221D] text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#2C3A2F]" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Full Enquiry Form */}
        <div className="bg-white border-[3px] border-white rounded-[32px] p-6 sm:p-10 shadow-[0_18px_42px_rgba(24,33,26,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A4E] mb-2">
                Send an Enquiry
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1B221D] tracking-[-0.015em] leading-[1.12] mb-3">
                Tell us about your site or supply requirement.
              </h2>
              <p className="text-sm text-[#505A53] leading-relaxed mb-6">
                Whether planning a private garden renovation, scheduling an AMC walkthrough, or placing a wholesale product order, our team responds within one business day.
              </p>
              <div className="space-y-2 text-xs text-[#4A5A4E] pt-4 border-t border-[#ECEBE5]">
                <p>
                  <strong className="text-[#1B221D]">General Inquiries:</strong> {BRAND.email}
                </p>
                <p>
                  <strong className="text-[#1B221D]">Export Trade Desk:</strong> {BRAND.exportEmail}
                </p>
                <p className="tabular-nums">
                  <strong className="text-[#1B221D]">Central Helpline:</strong> {BRAND.phone}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              {submittedRef ? (
                <div className="bg-[#F4F2ED] border border-[#DEDDD5] rounded-[24px] p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-white text-[#2C3A2F] flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-editorial text-2xl font-normal text-[#1B221D] mb-1.5">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-[#4A5A4E] max-w-md mx-auto mb-4">
                    Thank you, {name}. Your enquiry has been routed to{' '}
                    <strong className="text-[#1B221D]">{locationPref}</strong>.
                  </p>
                  <p className="text-xs font-semibold text-[#2C3A2F] mb-6 tabular-nums">
                    Ticket Reference: {submittedRef}
                  </p>
                  <button
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#2C3A2F] text-white text-xs font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cnt-name" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cnt-phone" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98422 00000"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cnt-email" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#FBFBF9] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cnt-branch" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                        Preferred Branch
                      </label>
                      <select
                        id="cnt-branch"
                        value={locationPref}
                        onChange={(e) => setLocationPref(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#F7F6F2] text-sm focus:outline-none focus:border-[#2C3A2F]"
                      >
                        {BRANCH_LOCATIONS.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.label} — {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-dept" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                      Topic / Department
                    </label>
                    <select
                      id="cnt-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#D8D7CE] bg-[#F7F6F2] text-sm focus:outline-none focus:border-[#2C3A2F]"
                    >
                      <option>Landscape Design Consultation</option>
                      {SERVICES.map((s) => (
                        <option key={s.id}>{s.name}</option>
                      ))}
                      {PRODUCTS.map((p) => (
                        <option key={p.id}>{p.name} Enquiry</option>
                      ))}
                      <option>B2B Export Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cnt-msg" className="block text-xs font-semibold text-[#3C4740] mb-1.5">
                      Message &amp; Project Details *
                    </label>
                    <textarea
                      id="cnt-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe site size, city, desired timeline, or product quantities..."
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
                    className="inline-flex items-center justify-center px-8 h-11 rounded-full bg-[#2C3A2F] hover:bg-[#1E2A21] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Enquiry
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
