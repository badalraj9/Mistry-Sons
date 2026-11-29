'use client';

import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import {
  formatINR,
  validatePatronNomination,
  type PatronNominationInput,
  type RoomId,
} from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';
import EditorialImage from './EditorialImage';
import PatronWalletPlanner from './PatronWalletPlanner';

interface PatronCircleRoomProps {
  onNavigate: (room: RoomId) => void;
}

const INITIAL_NOMINATION: PatronNominationInput = {
  fullName: '',
  email: '',
  city: '',
  tierInterest: 'founding-patron',
  nominatedBy: '',
  wardrobeNote: '',
  optInDispatches: false,
};

export default function PatronCircleRoom({ onNavigate }: PatronCircleRoomProps) {
  const [form, setForm] = useState<PatronNominationInput>(INITIAL_NOMINATION);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validatePatronNomination(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const code = `PC-${form.fullName.trim().slice(0, 2).toUpperCase()}-${String(
      form.fullName.trim().length * 137 + 410
    ).slice(0, 3)}`;
    setSubmittedRef(code);
  };

  return (
    <div className="text-[#F4F2ED] tracking-[0.01em]">
      {/* Opening Atmospheric Header */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 lg:px-10 lg:pt-24 lg:pb-20 border-b border-[#F4F2ED]/12">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#C6A482]">
            Room 04 · The Patron Circle
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.15] text-[#F4F2ED] [text-wrap:balance]">
            A quieter room for unhurried bespoke wardrobes
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#B8C1CE] max-w-[65ch]">
            Kept deliberately separate from daytime made-to-measure appointments, The Patron
            Circle serves founders, diplomats, and outstation families who maintain an archived
            paper pattern with our head cutter across seasons.
          </p>
        </div>

        <div className="mt-12">
          <EditorialImage
            src={HOUSE_IMAGES.patronCircleEvening}
            alt="Evening private tailoring salon in Ballard Estate illuminated by a single brass reading lamp beside a midnight barathea jacket"
            figureNumber="Fig. 5 —"
            caption="After 6:30 PM, the Ballard Estate salon closes to daytime traffic for single-patron bespoke fittings and cloth-archive reviews."
            aspectClass="aspect-[16/9]"
            darkSurface
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* Patron Tiers & Wardrobe Wallet */}
      <section
        aria-labelledby="patron-tiers-heading"
        className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20 border-b border-[#F4F2ED]/12"
      >
        <div className="max-w-2xl">
          <h2
            id="patron-tiers-heading"
            className="font-serif text-3xl sm:text-4xl font-normal text-[#F4F2ED] [text-wrap:balance]"
          >
            Two patron relationships, zero public checkout
          </h2>
          <p className="mt-3 text-sm leading-[1.7] text-[#B8C1CE]">
            Patronage is never sold online. Every relationship begins with a quiet conversation
            or an introduction from an existing house patron.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 border-t border-[#F4F2ED]/12 pt-10">
          {/* Founding Patron — grounded cleanly on Midnight Barathea */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#C6A482]">Mumbai &amp; MMR · By Introduction</p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#F4F2ED]">
                Founding Patron
              </h3>
              <p className="mt-2 text-sm text-[#B8C1CE] tabular-nums">
                Annual Wardrobe Wallet from {formatINR(250000)} (100% redeemable against cloth &amp;
                making; never expires)
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#F4F2ED]/10 pt-5 text-sm text-[#F4F2ED]/90">
                <li>
                  Private evening salon sittings (after 6:30 PM) or South Mumbai / Bandra residence
                  visits with our head cutter.
                </li>
                <li>
                  Reserved peak <span className="italic font-serif">muhurat</span> production
                  allocations during November–February and April–May wedding calendars.
                </li>
                <li>
                  Complimentary seasonal pressing, horn-button replacement, and posture adjustments
                  across the life of every archived garment.
                </li>
              </ul>
            </div>
          </div>

          {/* Outstation Patron — grounded cleanly on Midnight Barathea */}
          <div className="flex flex-col justify-between md:border-l md:border-[#F4F2ED]/12 md:pl-10">
            <div>
              <p className="text-xs text-[#C6A482]">
                Delhi, Bengaluru, Singapore, London &amp; Dubai
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#F4F2ED]">
                Outstation Patron
              </h3>
              <p className="mt-2 text-sm text-[#B8C1CE] tabular-nums">
                Annual Wardrobe Wallet from {formatINR(180000)} (full balance applies to
                commissions)
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#F4F2ED]/10 pt-5 text-sm text-[#F4F2ED]/90">
                <li>
                  Archived brown-paper pattern maintained in Ballard Estate so repeat tropical
                  suits and shirts can be cut while you travel.
                </li>
                <li>
                  Physical swatch folios couriered with handwritten mill weights prior to your
                  scheduled Mumbai stopover.
                </li>
                <li>
                  Coordinated 48-hour express basted fitting windows aligned with airport or hotel
                  itineraries in South Mumbai and BKC.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Single Focal Floating Dark Island: Interactive Wardrobe Wallet Ledger */}
        <div className="mt-14">
          <PatronWalletPlanner />
        </div>

        {/* Peak Muhurat Calm Note */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 border-t border-[#F4F2ED]/12 pt-10">
          <div>
            <h3 className="font-serif text-2xl text-[#F4F2ED]">How the Wardrobe Wallet works</h3>
            <p className="mt-3 text-sm leading-[1.7] text-[#B8C1CE] max-w-[60ch]">
              Your Wardrobe Wallet is not a membership fee—it is an itemized credit ledger held
              against future cloth bolts and bespoke making charges. Unused balance rolls forward
              indefinitely or is refunded in full upon written request.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-2xl text-[#F4F2ED]">Peak muhurat calm</h3>
            <p className="mt-3 text-sm leading-[1.7] text-[#B8C1CE] max-w-[60ch]">
              During winter wedding months, we reserve dedicated bench hours for Patron families
              so multi-garment ceremonial commissions (bandhgalas, sherwanis, and evening Barathea
              jackets) are never rushed past their three full fittings.
            </p>
          </div>
        </div>
      </section>

      {/* Discreet Request an Introduction / Nomination Form */}
      <section
        aria-labelledby="patron-introduction-heading"
        className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-wide text-[#C6A482]">
              Discreet inquiry
            </p>
            <h2
              id="patron-introduction-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#F4F2ED] [text-wrap:balance]"
            >
              Request an introduction or patron nomination
            </h2>
            <p className="text-sm leading-[1.7] text-[#B8C1CE]">
              Write briefly to our senior partner. We respond personally within two working days
              to arrange an unhurried evening tea at Ballard Estate—never an automated sales call.
            </p>
            <div className="pt-4 border-t border-[#F4F2ED]/12">
              <p className="text-xs text-[#B8C1CE]">
                Looking for a daytime Studio Made-to-Measure sitting instead?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="mt-2 thread-link thread-link-horn text-sm text-[#C6A482] cursor-pointer"
              >
                Return to Studio Booking (Chalk Linen room)
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 island-showroom-dark rounded-xl p-7 sm:p-10">
            {submittedRef ? (
              <div role="status" className="space-y-5">
                <div className="inline-flex items-center gap-2 text-xs text-[#C6A482]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Introduction request received · Reference {submittedRef}</span>
                </div>
                <h3 className="font-serif text-3xl text-[#F4F2ED]">
                  Thank you, {form.fullName.trim()}
                </h3>
                <p className="text-sm leading-[1.7] text-[#B8C1CE]">
                  Our senior partner has logged your note for the{' '}
                  <span className="text-[#F4F2ED]">
                    {form.tierInterest === 'founding-patron'
                      ? 'Founding Patron'
                      : 'Outstation Patron'}
                  </span>{' '}
                  circle ({form.city.trim()}). We will reply directly to{' '}
                  <span className="text-[#F4F2ED]">{form.email.trim()}</span> within two working
                  days.
                </p>
                <p className="text-xs text-[#B8C1CE]/85 border-t border-[#F4F2ED]/12 pt-4">
                  In keeping with our DPDP charter, your note is held solely for this introduction
                  and deleted immediately upon request.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setForm(INITIAL_NOMINATION);
                  }}
                  className="border border-[#F4F2ED]/30 px-4 py-2 text-xs text-[#F4F2ED] hover:bg-[#F4F2ED] hover:text-[#132238] transition-colors cursor-pointer"
                >
                  Submit another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patron-name"
                      className="block text-xs text-[#B8C1CE]"
                    >
                      Full name
                    </label>
                    <input
                      id="patron-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#B8C1CE]/50"
                      placeholder="e.g. Vikramaditya Rao"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#E8B49A]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patron-email"
                      className="block text-xs text-[#B8C1CE]"
                    >
                      Private email
                    </label>
                    <input
                      id="patron-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#B8C1CE]/50"
                      placeholder="name@domain.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#E8B49A]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patron-city"
                      className="block text-xs text-[#B8C1CE]"
                    >
                      Primary city
                    </label>
                    <input
                      id="patron-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#B8C1CE]/50"
                      placeholder="Mumbai, Singapore, London..."
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-xs text-[#E8B49A]">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patron-tier"
                      className="block text-xs text-[#B8C1CE]"
                    >
                      Circle interest
                    </label>
                    <select
                      id="patron-tier"
                      value={form.tierInterest}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          tierInterest: e.target.value as PatronNominationInput['tierInterest'],
                        })
                      }
                      className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED]"
                    >
                      <option value="founding-patron">Founding Patron (Mumbai)</option>
                      <option value="outstation-patron">Outstation Patron</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patron-nominator"
                    className="block text-xs text-[#B8C1CE]"
                  >
                    Introduced by an existing patron (optional)
                  </label>
                  <input
                    id="patron-nominator"
                    type="text"
                    value={form.nominatedBy}
                    onChange={(e) => setForm({ ...form, nominatedBy: e.target.value })}
                    className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#B8C1CE]/50"
                    placeholder="Leave blank if writing directly"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patron-note"
                    className="block text-xs text-[#B8C1CE]"
                  >
                    Wardrobe or upcoming occasion note
                  </label>
                  <textarea
                    id="patron-note"
                    rows={3}
                    value={form.wardrobeNote}
                    onChange={(e) => setForm({ ...form, wardrobeNote: e.target.value })}
                    className="mt-2 w-full bg-[#132238] border border-[#F4F2ED]/20 px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#B8C1CE]/50"
                    placeholder="e.g. Tropical worsted work wardrobe and winter evening bandhgala..."
                  />
                  {errors.wardrobeNote && (
                    <p className="mt-1.5 text-xs text-[#E8B49A]">{errors.wardrobeNote}</p>
                  )}
                </div>

                {/* DPDP-ready un-ticked optional checkbox */}
                <div className="space-y-2 border-t border-[#F4F2ED]/12 pt-5">
                  <label className="flex items-start gap-3 text-xs text-[#B8C1CE] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.optInDispatches}
                      onChange={(e) =>
                        setForm({ ...form, optInDispatches: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 accent-[#C6A482]"
                    />
                    <span>
                      Optional: send me twice-yearly notes when new Huddersfield or Bhagalpur
                      cloth bolts arrive. (Unchecked by default.)
                    </span>
                  </label>
                  <p className="text-xs text-[#B8C1CE]/80">
                    Measurement and correspondence records are stored strictly for tailoring and
                    deleted permanently on request under India&rsquo;s DPDP Act.
                  </p>
                </div>

                <button
                  type="submit"
                  className="tactile-btn-linen rounded-lg px-6 py-3 text-sm font-medium text-[#132238] cursor-pointer"
                >
                  Request an introduction
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
