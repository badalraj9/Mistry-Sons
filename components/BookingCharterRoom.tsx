'use client';

import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  COMMISSION_TIERS,
  formatINR,
  validateSittingRequest,
  type CommissionDocket,
  type RoomId,
  type SittingRequestInput,
  type SittingType,
} from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';
import EditorialImage from './EditorialImage';

interface BookingCharterRoomProps {
  initialSittingType: SittingType;
  carriedDocket?: CommissionDocket | null;
  onClearDocket?: () => void;
  onNavigate: (room: RoomId) => void;
}

const STUDIO_WINDOWS = [
  'Morning Light (10:30 AM – 11:30 AM)',
  'Midday Sitting (12:30 PM – 1:30 PM)',
  'Afternoon Sitting (3:30 PM – 4:30 PM)',
];

const PRIVATE_WINDOWS = [
  'Private Evening Salon (6:30 PM – 8:00 PM)',
  'Late Evening Salon (8:00 PM – 9:30 PM)',
  'Home / Residence Visit (Evening)',
];

export default function BookingCharterRoom({
  initialSittingType,
  carriedDocket = null,
  onClearDocket,
  onNavigate,
}: BookingCharterRoomProps) {
  const [form, setForm] = useState<SittingRequestInput>({
    sittingType: initialSittingType,
    fullName: '',
    email: '',
    phone: '',
    commissionInterest: carriedDocket?.tierName ?? COMMISSION_TIERS[0].name,
    preferredDate: '',
    timeWindow:
      initialSittingType === 'studio-mtm' ? STUDIO_WINDOWS[0] : PRIVATE_WINDOWS[0],
    residenceArea: '',
    notes: carriedDocket
      ? `Docket ${carriedDocket.referenceId}: ${carriedDocket.clothLabel} · ${carriedDocket.cutSummaryLine} · Target ${carriedDocket.targetMonth}`
      : '',
    optInDispatches: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [deletionNoteOpen, setDeletionNoteOpen] = useState(false);

  const windows = form.sittingType === 'studio-mtm' ? STUDIO_WINDOWS : PRIVATE_WINDOWS;
  const isHomeVisit =
    form.sittingType === 'private-bespoke' &&
    form.timeWindow.toLowerCase().includes('residence');

  const handleSwitchSittingType = (nextType: SittingType) => {
    setForm((prev) => ({
      ...prev,
      sittingType: nextType,
      timeWindow: nextType === 'studio-mtm' ? STUDIO_WINDOWS[0] : PRIVATE_WINDOWS[0],
      commissionInterest:
        nextType === 'studio-mtm' ? COMMISSION_TIERS[0].name : COMMISSION_TIERS[2].name,
    }));
    setErrors({});
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateSittingRequest(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    const code = `MS-${form.sittingType === 'studio-mtm' ? 'ST' : 'PR'}-${String(
      form.fullName.trim().length * 211 + 305
    ).slice(0, 3)}`;
    setConfirmedRef(code);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header paired with Basted Fitting Salon plate */}
      <header className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end border-b border-[#1C1F22]/12 pb-16">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            Room 05 · Book a Sitting &amp; House Charter
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.15] text-[#1C1F22] [text-wrap:balance]">
            Reserve an unhurried sitting in Ballard Estate
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#5B6168] max-w-[65ch]">
            Choose between a daytime Made-to-Measure studio sitting or a private Bespoke evening /
            residence appointment. Every sitting is complimentary and carries zero obligation to
            commission on the day.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={HOUSE_IMAGES.bespokeBastedFitting}
            alt="Unfinished basted charcoal tropical worsted wool jacket with cream silk tacking stitches beside a Burma teak mirror in Ballard Estate"
            figureNumber="Fig. 7 —"
            caption="A first basted fitting in our Fort salon: cream silk tacking stitches allow shoulder pitch and collar hug to be tuned by hand."
            aspectClass="aspect-[4/3]"
            priority
          />
        </div>
      </header>

      {/* Split Sitting Selector + Form */}
      <section aria-labelledby="booking-form-heading" className="py-14 border-b border-[#1C1F22]/12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 4 cols: Sitting Mode Split + Studio Info */}
          <div className="lg:col-span-4 space-y-6">
            <h2 id="booking-form-heading" className="font-serif text-2xl text-[#1C1F22]">
              1. Select sitting room
            </h2>

            <div role="radiogroup" aria-label="Sitting type" className="space-y-3">
              <button
                type="button"
                role="radio"
                aria-checked={form.sittingType === 'studio-mtm'}
                onClick={() => handleSwitchSittingType('studio-mtm')}
                className={`w-full text-left rounded-xl p-5 border transition-colors duration-200 cursor-pointer ${
                  form.sittingType === 'studio-mtm'
                    ? 'bg-[#EAE5DC]/90 border-[#7A5C43]'
                    : 'bg-[#F4F2ED] border-[#1C1F22]/12 hover:border-[#7A5C43]/50'
                }`}
              >
                <p className="text-xs text-[#7A5C43]">Daytime Studio · 60 min</p>
                <p className="mt-1 font-serif text-xl text-[#1C1F22]">
                  Studio MTM Sitting
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5B6168]">
                  Natural daylight cloth inspection on Sprott Road, Ballard Estate. Tuesday to
                  Saturday, 10:30 AM – 5:30 PM.
                </p>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={form.sittingType === 'private-bespoke'}
                onClick={() => handleSwitchSittingType('private-bespoke')}
                className={`w-full text-left rounded-xl p-5 border transition-colors duration-200 cursor-pointer ${
                  form.sittingType === 'private-bespoke'
                    ? 'bg-[#132238] border-[#132238] text-[#F4F2ED]'
                    : 'bg-[#F4F2ED] border-[#1C1F22]/12 hover:border-[#132238]/60 text-[#1C1F22]'
                }`}
              >
                <p
                  className={`text-xs ${
                    form.sittingType === 'private-bespoke'
                      ? 'text-[#C6A482]'
                      : 'text-[#7A5C43]'
                  }`}
                >
                  Private Salon or Residence · 90 min
                </p>
                <p className="mt-1 font-serif text-xl">Private Evening / Home Sitting</p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    form.sittingType === 'private-bespoke'
                      ? 'text-[#B8C1CE]'
                      : 'text-[#5B6168]'
                  }`}
                >
                  Closed-door evening salon for Full Bespoke &amp; Patron clients, or cutter visits
                  across South Mumbai, Worli, and Bandra West.
                </p>
              </button>
            </div>

            <div className="border-t border-[#1C1F22]/12 pt-5 text-xs leading-relaxed text-[#5B6168] space-y-2">
              <p className="font-medium text-[#1C1F22]">Mistry &amp; Sons Studio</p>
              <p>
                Second Floor, Wakefield House, Sprott Road, Ballard Estate, Fort, Mumbai 400001
              </p>
              <p>Closed Sundays &amp; public holidays. Valet parking on Sprott Road.</p>
              <button
                type="button"
                onClick={() => onNavigate('circle')}
                className="pt-1 thread-link thread-link-horn text-[#132238] font-medium cursor-pointer"
              >
                Seeking Patron Circle introduction instead?
              </button>
            </div>
          </div>

          {/* Right 8 cols: Floating Appointment Desk Island */}
          <div className="lg:col-span-8 island-showroom rounded-xl p-7 sm:p-10">
            {carriedDocket && !confirmedRef && (
              <div className="mb-7 rounded-lg bg-[#EAE5DC]/75 border border-[#7A5C43]/35 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#7A5C43]">
                      Attached studio cutting slip · {carriedDocket.referenceId}
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#1C1F22]">
                      {carriedDocket.tierName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B6168]">
                      {carriedDocket.clothLabel} · Target {carriedDocket.targetMonth} (
                      {carriedDocket.leadWeeksLabel})
                    </p>
                    <p className="mt-1 text-xs text-[#1C1F22]/85">
                      {carriedDocket.cutSummaryLine}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-lg text-[#132238] tabular-nums">
                      {formatINR(carriedDocket.estimate.totalINR)}
                    </p>
                    {onClearDocket && (
                      <button
                        type="button"
                        onClick={onClearDocket}
                        aria-label="Remove attached studio cutting slip"
                        className="mt-1 inline-flex items-center gap-1 text-xs text-[#5B6168] hover:text-[#1C1F22] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {confirmedRef ? (
              <div role="status" className="space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7A5C43]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Request received · Sitting reference {confirmedRef}</span>
                </div>
                <h3 className="font-serif text-3xl text-[#1C1F22]">
                  We have reserved your request, {form.fullName.trim()}
                </h3>
                <p className="text-sm leading-[1.7] text-[#5B6168] max-w-[60ch]">
                  Our studio desk will send a plain calendar confirmation to{' '}
                  <span className="text-[#1C1F22] font-medium">{form.email.trim()}</span> within
                  four studio hours. Nothing is charged at booking.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F2ED] border border-[#1C1F22]/10 p-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#5B6168]">Sitting room</dt>
                    <dd className="mt-1 font-medium text-[#1C1F22]">
                      {form.sittingType === 'studio-mtm'
                        ? 'Studio MTM Sitting (Ballard Estate)'
                        : 'Private Evening / Home Sitting'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B6168]">Preferred date &amp; window</dt>
                    <dd className="mt-1 font-medium text-[#1C1F22] tabular-nums">
                      {form.preferredDate} · {form.timeWindow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B6168]">Commission interest</dt>
                    <dd className="mt-1 text-[#1C1F22]">{form.commissionInterest}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B6168]">Optional cloth dispatches</dt>
                    <dd className="mt-1 text-[#1C1F22]">
                      {form.optInDispatches ? 'Opted in (twice yearly)' : 'Not subscribed'}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmedRef(null);
                    setForm({
                      sittingType: form.sittingType,
                      fullName: '',
                      email: '',
                      phone: '',
                      commissionInterest: COMMISSION_TIERS[0].name,
                      preferredDate: '',
                      timeWindow: windows[0],
                      residenceArea: '',
                      notes: '',
                      optInDispatches: false,
                    });
                  }}
                  className="border border-[#1C1F22]/25 px-4 py-2 text-xs font-medium text-[#1C1F22] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
                >
                  Book another sitting
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="sitting-name"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Full name
                    </label>
                    <input
                      id="sitting-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                      placeholder="e.g. Rohan Mehta"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sitting-email"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Email address
                    </label>
                    <input
                      id="sitting-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                      placeholder="rohan@domain.in"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="sitting-phone"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Phone number
                    </label>
                    <input
                      id="sitting-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22] tabular-nums"
                      placeholder="+91 98201 00000"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sitting-commission"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Primary commission interest
                    </label>
                    <select
                      id="sitting-commission"
                      value={form.commissionInterest}
                      onChange={(e) =>
                        setForm({ ...form, commissionInterest: e.target.value })
                      }
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                    >
                      {COMMISSION_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.name}>
                          {tier.name}
                        </option>
                      ))}
                      <option value="Cloth review & general consultation">
                        Cloth review &amp; general consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="sitting-date"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Preferred date
                    </label>
                    <input
                      id="sitting-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22] tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sitting-window"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Preferred sitting window
                    </label>
                    <select
                      id="sitting-window"
                      value={form.timeWindow}
                      onChange={(e) => setForm({ ...form, timeWindow: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                    >
                      {windows.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                    {errors.timeWindow && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.timeWindow}</p>
                    )}
                  </div>
                </div>

                {isHomeVisit && (
                  <div>
                    <label
                      htmlFor="sitting-residence"
                      className="block text-xs font-medium text-[#5B6168]"
                    >
                      Mumbai neighbourhood for residence sitting
                    </label>
                    <input
                      id="sitting-residence"
                      type="text"
                      value={form.residenceArea ?? ''}
                      onChange={(e) => setForm({ ...form, residenceArea: e.target.value })}
                      className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                      placeholder="e.g. Cuffe Parade, Malabar Hill, Worli, Bandra West"
                    />
                    {errors.residenceArea && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.residenceArea}</p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="sitting-notes"
                    className="block text-xs font-medium text-[#5B6168]"
                  >
                    Cloth preferences or event date (optional)
                  </label>
                  <textarea
                    id="sitting-notes"
                    rows={3}
                    value={form.notes ?? ''}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-2 w-full bg-[#F4F2ED] border border-[#1C1F22]/20 px-3.5 py-2.5 text-sm text-[#1C1F22]"
                    placeholder="e.g. Bringing my own 3.5m Huddersfield cloth, or planning for a December wedding..."
                  />
                </div>

                {/* DPDP-Ready Privacy by Design: Un-ticked optional checkbox + plain retention notice */}
                <div className="space-y-2.5 border-t border-[#1C1F22]/12 pt-5">
                  <label className="flex items-start gap-3 text-xs text-[#1C1F22] cursor-pointer">
                    <input
                      id="dpdp-optin"
                      type="checkbox"
                      checked={form.optInDispatches}
                      onChange={(e) =>
                        setForm({ ...form, optInDispatches: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 accent-[#7A5C43]"
                    />
                    <span>
                      Optional: send me seasonal notes when new tropical wool or handloom silk
                      bolts arrive. (Unchecked by default; zero promotional blasts.)
                    </span>
                  </label>
                  <p className="text-xs leading-relaxed text-[#5B6168]">
                    Measurement, posture, and fitting records are stored solely for tailoring your
                    garments and are permanently deleted upon request in compliance with India&rsquo;s
                    Digital Personal Data Protection (DPDP) Act.
                  </p>
                </div>

                <button
                  type="submit"
                  className="tactile-btn-dark rounded-lg px-7 py-3 text-sm font-medium text-[#F4F2ED] cursor-pointer"
                >
                  Book a sitting
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* House Ethics & Privacy Charter */}
      <section
        id="house-charter"
        aria-labelledby="house-charter-heading"
        className="pt-16"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            The House Charter
          </p>
          <h2 id="house-charter-heading" className="mt-2 font-serif text-3xl text-[#1C1F22]">
            Ethics, workshop pay, cloth honesty &amp; DPDP privacy
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#1C1F22]/12 pt-8">
          <div>
            <h3 className="font-serif text-xl text-[#1C1F22]">Fair workshop pay</h3>
            <p className="mt-2.5 text-sm leading-[1.68] text-[#5B6168]">
              Every master cutter, coatmaker, and trouser-maker in our Fort workshop receives a
              fixed monthly salary with Provident Fund, health insurance, and paid monsoon leave—never
              rushed piece-rate sweatshop wages.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-[#1C1F22]">IWTO cloth labeling honesty</h3>
            <p className="mt-2.5 text-sm leading-[1.68] text-[#5B6168]">
              We show the exact mill selvedge, micron count, and fiber composition before cutting.
              Pure wool is never quietly blended with polyester, and Indian handloom weaves credit
              the originating guild directly on your docket.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-[#1C1F22]">DPDP data deletion rights</h3>
            <p className="mt-2.5 text-sm leading-[1.68] text-[#5B6168]">
              Your measurements, paper pattern ID, and phone number are never shared with third-party
              marketers or ad trackers. Request erasure at any time and both digital and paper
              copies are purged within 7 working days.
            </p>
            <button
              type="button"
              onClick={() => setDeletionNoteOpen((prev) => !prev)}
              className="mt-3 thread-link thread-link-horn text-xs font-medium text-[#7A5C43] cursor-pointer"
            >
              {deletionNoteOpen ? 'Hide erasure procedure' : 'How to request record deletion'}
            </button>
            {deletionNoteOpen && (
              <p className="mt-2.5 text-xs leading-relaxed text-[#1C1F22] bg-[#E7E2D8] p-3 border border-[#1C1F22]/10">
                Email <span className="font-medium">charter@mistryandsons.in</span> with subject
                &ldquo;Erase Tailoring Record&rdquo; or sign a paper slip at Ballard Estate. We
                confirm deletion in writing within 7 working days.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
