import { useEffect, useState, FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { BRAND, PRODUCTS, SERVICES } from '../data/catalog';

interface EstimateModalProps {
  isOpen: boolean;
  preselectedItem?: string;
  onClose: () => void;
}

export function EstimateModal({
  isOpen,
  preselectedItem,
  onClose,
}: EstimateModalProps) {
  const [selectedItem, setSelectedItem] = useState(
    preselectedItem || SERVICES[0].name
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedItem) {
      setSelectedItem(preselectedItem);
    }
  }, [preselectedItem]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, phone number, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    const refId = `UG-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('unigrow_enquiries') || '[]');
      existing.unshift({
        refId,
        type: 'estimate_modal',
        item: selectedItem,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        notes: notes.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('unigrow_enquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota errors
    }
    setSubmittedRef(refId);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1E17]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-modal-enter relative w-full max-w-lg bg-white rounded-2xl border border-[#E0E5DE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#EEF1EC]">
          <div>
            <p className="text-xs font-semibold text-[#D95A22] mb-1">
              Free Consultation &amp; Quote
            </p>
            <h2
              id="estimate-modal-title"
              className="font-display text-xl font-bold text-[#121815]"
            >
              Request an Estimate
            </h2>
          </div>
          <button
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#525D57] hover:bg-[#F6F7F4] hover:text-[#121815] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedRef ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-[#E8EDE9] text-[#163B2A] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#121815] mb-1.5">
                Enquiry Logged
              </h3>
              <p className="text-sm text-[#525D57] leading-relaxed max-w-sm mx-auto mb-4">
                Thank you, {name}. Our specialist team will follow up regarding{' '}
                <strong className="text-[#121815]">{selectedItem}</strong> within one business day.
              </p>
              <div className="text-xs text-[#4A6557] mb-6 tabular-nums">
                Reference ID: <span className="font-semibold text-[#121815]">{submittedRef}</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <a
                  href={`${BRAND.whatsappHref}?text=${encodeURIComponent(
                    `Hello UNIGROW, my estimate reference is ${submittedRef} for ${selectedItem}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#163B2A] hover:bg-[#21513B] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Continue on WhatsApp
                </a>
                <button
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 rounded-full border border-[#DCE2DA] text-[#121815] hover:bg-[#F6F7F4] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-item" className="block text-xs font-semibold text-[#37423D] mb-1.5">
                  Service or Product
                </label>
                <select
                  id="modal-item"
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#D4DBD2] bg-[#F9FAF8] text-sm text-[#121815] focus:outline-none focus:border-[#163B2A]"
                >
                  <optgroup label="Landscaping & Services">
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.name}>
                        {srv.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Garden Supply & Export Products">
                    {PRODUCTS.map((prd) => (
                      <option key={prd.id} value={prd.name}>
                        {prd.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-[#37423D] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D4DBD2] bg-white text-sm text-[#121815] placeholder:text-[#7D8781] focus:outline-none focus:border-[#163B2A]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#37423D] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98422 00000"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D4DBD2] bg-white text-sm text-[#121815] placeholder:text-[#7D8781] focus:outline-none focus:border-[#163B2A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-semibold text-[#37423D] mb-1.5">
                  Email Address
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full h-11 px-3.5 rounded-xl border border-[#D4DBD2] bg-white text-sm text-[#121815] placeholder:text-[#7D8781] focus:outline-none focus:border-[#163B2A]"
                />
              </div>

              <div>
                <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#37423D] mb-1.5">
                  Project Area / Quantity Notes (Optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., 3,500 sq ft villa lawn, or 1 × 40ft container inquiry"
                  className="w-full p-3.5 rounded-xl border border-[#D4DBD2] bg-white text-sm text-[#121815] placeholder:text-[#7D8781] focus:outline-none focus:border-[#163B2A] resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#B33915] bg-[#FDF1EC] border border-[#F5CEC0] px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-11 rounded-full bg-[#D95A22] hover:bg-[#BE4B18] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Estimate Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
