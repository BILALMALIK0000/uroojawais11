import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { StudioMedia } from '../components/StudioMedia';
import { ATELIER_CRAFT_IMAGE, WHATSAPP_BASE_URL, WHATSAPP_DISPLAY_NUMBER } from '../data/catalog';

interface AppointmentConfirmation {
  reference: string;
  name: string;
  studio: string;
  date: string;
  occasion: string;
}

export const AtelierPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studio, setStudio] = useState('Tariq Road Studio, Karachi');
  const [occasion, setOccasion] = useState('Bespoke Formal Fitting');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<AppointmentConfirmation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !preferredDate) {
      setError('Please enter your name, contact number, and preferred date.');
      return;
    }
    setError(null);
    setConfirmation({
      reference: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      studio,
      date: preferredDate,
      occasion,
    });
  };

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E6E1D8]">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
            The House of Urooj Awais
          </p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Quiet tailoring shaped by heritage textile craft.
          </h1>
          <p className="text-base text-[#5E5850] leading-relaxed">
            Founded with a singular focus on tactile longevity, Urooj Awais pairs traditional Pakistani adda embroidery and handloom weaving with crisp architectural pattern-making. Every garment is cut in small batches at our Karachi workshop.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E6E1D8]">
            <div>
              <p className="text-sm font-semibold text-[#171614]">Karachi Flagship Studio</p>
              <p className="text-xs text-[#6B655E] mt-1 leading-relaxed">
                Tariq Road, PECHS Block 2, Karachi · Mon–Sat 11:00–21:00
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#171614]">WhatsApp Concierge</p>
              <p className="text-xs text-[#6B655E] mt-1 leading-relaxed">
                Direct sizing & order desk:{' '}
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1B3B33] hover:underline tabular-nums"
                >
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[320px] rounded-lg overflow-hidden border border-[#E6E1D8]">
            <StudioMedia
              src={ATELIER_CRAFT_IMAGE}
              alt="Artisan embroidery work inside the Urooj Awais Tariq Road atelier"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Private Fitting Appointment Request */}
      <section className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
            Private Client Services
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#171614]">
            Book a Bespoke Fitting
          </h2>
          <p className="text-sm text-[#5E5850] leading-relaxed">
            Reserve an individual styling or custom measurement consultation with our senior pattern makers at Tariq Road, Karachi, or request a virtual video fitting.
          </p>
        </div>

        <div className="lg:col-span-7">
          {confirmation ? (
            <div className="p-8 rounded-lg border border-[#DCD6CA] bg-[#F4F1EA] space-y-4">
              <div className="flex items-center gap-2.5 text-[#1B3B33]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  Appointment Confirmed · {confirmation.reference}
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#171614]">
                We look forward to welcoming you, {confirmation.name}.
              </h3>
              <p className="text-sm text-[#5E5850] leading-relaxed">
                Your {confirmation.occasion} consultation at {confirmation.studio} is scheduled for{' '}
                <span className="font-semibold text-[#171614] tabular-nums">
                  {confirmation.date}
                </span>
                . Our client concierge will reach out via phone to confirm your arrival window.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                    `Hello Urooj Awais, I booked a fitting (${confirmation.reference}) for ${confirmation.occasion} at ${confirmation.studio} on ${confirmation.date}. Name: ${confirmation.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Confirm via WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-4 py-2 text-xs font-semibold border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] rounded-md hover:bg-[#EFECE5] cursor-pointer"
                >
                  Book Another Consultation
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-lg border border-[#E6E1D8] bg-[#F5F2EB] space-y-4"
            >
              {error && (
                <p className="text-xs font-medium text-[#8C2D2D] bg-[#F9EAE8] border border-[#E5C5C1] px-3 py-2 rounded">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ayesha Khan"
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Phone / WhatsApp *</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Email Address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Preferred Date *</span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Studio Location</span>
                  <select
                    value={studio}
                    onChange={(e) => setStudio(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  >
                    <option value="Tariq Road Studio, Karachi">Tariq Road Studio, Karachi</option>
                    <option value="Virtual Video Consultation">Virtual Video Consultation</option>
                  </select>
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                  <span>Consultation Type</span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  >
                    <option value="Bespoke Formal Fitting">Bespoke Formal Fitting</option>
                    <option value="Menswear Bandhgala Tailoring">Menswear Bandhgala Tailoring</option>
                    <option value="Seasonal Pret Styling">Seasonal Pret Styling</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5 text-xs font-medium text-[#3F3B36]">
                <span>Silhouette or Fabric Notes</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share garments you wish to try or custom measurement preferences..."
                  className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                />
              </label>

              <button
                type="submit"
                className="px-6 py-3 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors cursor-pointer"
              >
                Request Private Appointment
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
