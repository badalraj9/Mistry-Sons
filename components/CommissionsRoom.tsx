'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  COMMISSION_TIERS,
  DEFAULT_HOUSE_CUT,
  FABRIC_SWATCHES,
  HOUSE_CUT_OPTIONS,
  MONTHS,
  createCommissionDocket,
  formatDocketPlainText,
  formatINR,
  getWeddingLeadTimeGuidance,
  type CommissionCategory,
  type CommissionDocket,
  type HouseCutSelection,
  type MonthName,
  type RoomId,
} from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';
import EditorialImage from './EditorialImage';
import TailorBlueprintSvg from './TailorBlueprintSvg';

interface CommissionsRoomProps {
  initialSwatchId?: string | null;
  onNavigate: (room: RoomId) => void;
  onCarryDocketToBooking: (docket: CommissionDocket) => void;
}

type CategoryFilter = 'all' | CommissionCategory;

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Commissions' },
  { id: 'mtm', label: 'Made-to-Measure' },
  { id: 'bespoke', label: 'Full Bespoke' },
  { id: 'indian', label: 'Indian Formalwear' },
  { id: 'shirting', label: 'Shirting' },
];

function resolveInitialTierForSwatch(swatchId: string | null | undefined): string {
  if (!swatchId) return 'full-bespoke';
  const swatch = FABRIC_SWATCHES.find((s) => s.id === swatchId);
  if (!swatch) return 'full-bespoke';
  if (swatch.idealFor.includes('bespoke')) return 'full-bespoke';
  if (swatch.idealFor.includes('indian')) return 'indian-bandhgala';
  if (swatch.idealFor.includes('shirting')) return 'bespoke-shirt';
  return 'mid-mtm';
}

export default function CommissionsRoom({
  initialSwatchId,
  onCarryDocketToBooking,
}: CommissionsRoomProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedTierId, setSelectedTierId] = useState<string>(() =>
    resolveInitialTierForSwatch(initialSwatchId)
  );
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>(
    () => initialSwatchId ?? 'high-twist-tropical'
  );
  const [targetMonth, setTargetMonth] = useState<MonthName>('December');
  const [houseCut, setHouseCut] = useState<HouseCutSelection>(() => {
    const initialTier = resolveInitialTierForSwatch(initialSwatchId);
    if (initialTier === 'indian-bandhgala' || initialTier === 'indian-sherwani') {
      return { ...DEFAULT_HOUSE_CUT, lapel: 'mandarin-bandhgala' };
    }
    if (initialSwatchId === 'midnight-barathea') {
      return { ...DEFAULT_HOUSE_CUT, lapel: 'evening-peak', lining: 'full-cupro' };
    }
    return DEFAULT_HOUSE_CUT;
  });
  const [copiedSlip, setCopiedSlip] = useState(false);

  const visibleTiers =
    categoryFilter === 'all'
      ? COMMISSION_TIERS
      : COMMISSION_TIERS.filter((tier) => tier.category === categoryFilter);

  const selectedTier =
    COMMISSION_TIERS.find((t) => t.id === selectedTierId) ?? COMMISSION_TIERS[2];

  const compatibleSwatches = FABRIC_SWATCHES.filter((s) =>
    s.idealFor.includes(selectedTier.category)
  );

  // Ensure swatch remains valid when switching between suits and shirting
  const effectiveSwatchId =
    selectedSwatchId === 'client-own-cloth' ||
    compatibleSwatches.some((s) => s.id === selectedSwatchId)
      ? selectedSwatchId
      : compatibleSwatches[0]?.id ?? 'high-twist-tropical';

  const activeClothName =
    effectiveSwatchId === 'client-own-cloth'
      ? 'Client-Own-Cloth (CMT)'
      : FABRIC_SWATCHES.find((s) => s.id === effectiveSwatchId)?.name ??
        'Charcoal High-Twist Tropical';

  const docket = createCommissionDocket({
    tierId: selectedTier.id,
    swatchId: effectiveSwatchId,
    targetMonth,
    cut: houseCut,
  });
  const estimate = docket.estimate;

  const leadGuidance = getWeddingLeadTimeGuidance(selectedTier.id, targetMonth);

  const handleSelectTier = (tierId: string) => {
    setSelectedTierId(tierId);
    const nextTier = COMMISSION_TIERS.find((t) => t.id === tierId);
    if (nextTier) {
      if (nextTier.category === 'indian') {
        setHouseCut((prev) => ({ ...prev, lapel: 'mandarin-bandhgala' }));
      } else if (houseCut.lapel === 'mandarin-bandhgala') {
        setHouseCut((prev) => ({ ...prev, lapel: 'rolled-notch' }));
      }
      if (selectedSwatchId !== 'client-own-cloth') {
        const firstMatch = FABRIC_SWATCHES.find((s) =>
          s.idealFor.includes(nextTier.category)
        );
        if (firstMatch) {
          setSelectedSwatchId(firstMatch.id);
        }
      }
    }
  };

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(formatDocketPlainText(docket));
      setCopiedSlip(true);
      window.setTimeout(() => setCopiedSlip(false), 2400);
    } catch {
      setCopiedSlip(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header paired with Archived Pattern Cabinet plate */}
      <header className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end border-b border-[#1C1F22]/12 pb-16">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            Room 03 · Commissions
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.15] text-[#1C1F22] [text-wrap:balance]">
            Clear price bands, real lead times, zero &ldquo;DM for price&rdquo;
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#5B6168] max-w-[65ch]">
            Every suit, bandhgala, sherwani, and shirt is quoted transparently as Making Charge
            plus Cloth, with Indian GST thresholds shown up front before you book a sitting.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={HOUSE_IMAGES.patternArchiveCabinet}
            alt="Archived brown craft-paper bespoke suit patterns hanging on brass hooks inside a Burma teak cabinet in Ballard Estate"
            figureNumber="Fig. 6 —"
            caption="Individual brown-paper bespoke patterns archived by client name and date in our Fort cutting room."
            aspectClass="aspect-[4/3]"
            priority
          />
        </div>
      </header>

      {/* SECTION A: Filterable Commission Ledger */}
      <section aria-labelledby="commission-bands-heading" className="py-14 border-b border-[#1C1F22]/12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="commission-bands-heading" className="font-serif text-3xl text-[#1C1F22]">
            Studio &amp; Bespoke Schedule
          </h2>

          {/* Interactive recessed segmented filter rail */}
          <div
            role="tablist"
            aria-label="Filter commission categories"
            className="island-inset flex flex-wrap items-center gap-1.5 rounded-xl p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = categoryFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'tactile-btn-dark text-[#F4F2ED]'
                      : 'text-[#5B6168] hover:text-[#1C1F22]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-b border-[#1C1F22]/12 divide-y divide-[#1C1F22]/12">
          {visibleTiers.map((tier) => (
            <article
              key={tier.id}
              className="py-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <p className="text-xs text-[#7A5C43]">{tier.subtitle}</p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#1C1F22]">{tier.name}</h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#5B6168] max-w-[52ch]">
                  {tier.summary}
                </p>
              </div>

              <dl className="lg:col-span-4 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                <div>
                  <dt className="text-xs text-[#5B6168]">Making charge</dt>
                  <dd className="mt-1 font-medium text-[#1C1F22] tabular-nums">
                    {formatINR(tier.makingChargeINR)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6168]">Typical cloth</dt>
                  <dd className="mt-1 text-[#1C1F22] tabular-nums">
                    {formatINR(tier.typicalClothRangeINR[0])} –{' '}
                    {formatINR(tier.typicalClothRangeINR[1])}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6168]">Standard turnaround</dt>
                  <dd className="mt-1 text-[#1C1F22] tabular-nums">
                    {tier.leadWeeksStandard[0]}–{tier.leadWeeksStandard[1]} weeks
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6168]">Wedding season</dt>
                  <dd className="mt-1 text-[#7A5C43] tabular-nums">
                    {tier.leadWeeksWedding[0]}–{tier.leadWeeksWedding[1]} weeks
                  </dd>
                </div>
              </dl>

              <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-3">
                <p className="text-xs text-[#5B6168] lg:text-right">
                  {tier.fittingsCount} {tier.fittingsCount === 1 ? 'fitting' : 'fittings'} ·{' '}
                  {tier.typicalMeters} m cloth
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleSelectTier(tier.id);
                    document
                      .getElementById('transparent-estimator')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="thread-link thread-link-horn text-sm font-medium text-[#132238] cursor-pointer"
                >
                  Estimate with cloth &amp; GST
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION B: Interactive Making Charge + Cloth + GST Estimator */}
      <section
        id="transparent-estimator"
        aria-labelledby="estimator-heading"
        className="py-16 border-b border-[#1C1F22]/12"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            Transparent invoice preview
          </p>
          <h2 id="estimator-heading" className="mt-2 font-serif text-3xl text-[#1C1F22]">
            Making Charge, Cloth &amp; GST Calculator
          </h2>
          <p className="mt-3 text-sm leading-[1.68] text-[#5B6168]">
            Verify exactly how making labour, cloth meterage, and Indian GST slabs apply—including
            the ₹2,500 shirting GST threshold (5% up to ₹2,500; 12% above ₹2,500) and Client-Own-Cloth
            (CMT) tailoring.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Grounded Controls on Canvas */}
          <div className="lg:col-span-6 space-y-6 border-t border-[#1C1F22]/12 pt-6">
            <div>
              <label
                htmlFor="estimator-tier"
                className="block text-xs font-medium text-[#5B6168]"
              >
                1. Garment &amp; construction tier
              </label>
              <select
                id="estimator-tier"
                value={selectedTier.id}
                onChange={(e) => handleSelectTier(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3.5 py-3 text-sm text-[#1C1F22]"
              >
                {COMMISSION_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.name} — Making {formatINR(tier.makingChargeINR)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="estimator-cloth"
                className="block text-xs font-medium text-[#5B6168]"
              >
                2. Cloth bolt or Client-Own-Cloth (CMT)
              </label>
              <select
                id="estimator-cloth"
                value={effectiveSwatchId}
                onChange={(e) => setSelectedSwatchId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3.5 py-3 text-sm text-[#1C1F22]"
              >
                {compatibleSwatches.map((swatch) => (
                  <option key={swatch.id} value={swatch.id}>
                    {swatch.name} ({swatch.gsm} GSM · {formatINR(swatch.pricePerMeterINR)}/m)
                  </option>
                ))}
                <option value="client-own-cloth">
                  Bring my own cloth — Cut-Make-Trim (CMT · ₹0 cloth)
                </option>
              </select>
            </div>

            {/* Grounded House Cut Specification Selectors (for tailored coats & formalwear) */}
            {selectedTier.category !== 'shirting' && (
              <div className="border-t border-[#1C1F22]/10 pt-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#1C1F22]">
                    3. House cut &amp; internal construction notes
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B6168]">
                    Adjusting shoulder, lapel, and lining updates your cutting-table blueprint and
                    studio docket at zero hidden surcharge.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cut-shoulder"
                      className="block text-xs text-[#5B6168]"
                    >
                      Shoulder line
                    </label>
                    <select
                      id="cut-shoulder"
                      value={houseCut.shoulder}
                      onChange={(e) =>
                        setHouseCut((prev) => ({
                          ...prev,
                          shoulder: e.target.value as HouseCutSelection['shoulder'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3 py-2 text-xs text-[#1C1F22]"
                    >
                      {HOUSE_CUT_OPTIONS.shoulder.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cut-lapel"
                      className="block text-xs text-[#5B6168]"
                    >
                      Collar &amp; lapel
                    </label>
                    <select
                      id="cut-lapel"
                      value={houseCut.lapel}
                      onChange={(e) =>
                        setHouseCut((prev) => ({
                          ...prev,
                          lapel: e.target.value as HouseCutSelection['lapel'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3 py-2 text-xs text-[#1C1F22]"
                    >
                      {HOUSE_CUT_OPTIONS.lapel.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cut-lining"
                      className="block text-xs text-[#5B6168]"
                    >
                      Coastal lining
                    </label>
                    <select
                      id="cut-lining"
                      value={houseCut.lining}
                      onChange={(e) =>
                        setHouseCut((prev) => ({
                          ...prev,
                          lining: e.target.value as HouseCutSelection['lining'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3 py-2 text-xs text-[#1C1F22]"
                    >
                      {HOUSE_CUT_OPTIONS.lining.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cut-trouser"
                      className="block text-xs text-[#5B6168]"
                    >
                      Trouser architecture
                    </label>
                    <select
                      id="cut-trouser"
                      value={houseCut.trouser}
                      onChange={(e) =>
                        setHouseCut((prev) => ({
                          ...prev,
                          trouser: e.target.value as HouseCutSelection['trouser'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3 py-2 text-xs text-[#1C1F22]"
                    >
                      {HOUSE_CUT_OPTIONS.trouser.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-[#1C1F22]/10 pt-5">
              <p className="text-xs font-medium text-[#1C1F22]">
                Quick check: ₹2,500 Shirt GST threshold
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5B6168]">
                Compare our Coimbatore 2-Ply house poplin shirt (stays below ₹2,500 at 5% GST)
                against Italian Giza 87 poplin (above ₹2,500 at 12% GST):
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTierId('bespoke-shirt');
                    setSelectedSwatchId('house-cotton-poplin');
                  }}
                  className="tactile-btn-linen rounded-lg px-3.5 py-2 text-xs font-medium text-[#1C1F22] cursor-pointer"
                >
                  Shirt ≤ ₹2,500 (5% GST)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTierId('bespoke-shirt');
                    setSelectedSwatchId('giza-poplin-shirting');
                  }}
                  className="tactile-btn-linen rounded-lg px-3.5 py-2 text-xs font-medium text-[#1C1F22] cursor-pointer"
                >
                  Shirt &gt; ₹2,500 (12% GST)
                </button>
              </div>
            </div>
          </div>

          {/* Itemized Studio Docket & Chalk Blueprint Floating Island */}
          <div
            aria-live="polite"
            className="lg:col-span-6 island-showroom-warm rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-[#7A5C43]">
                    Estimated studio docket · {docket.referenceId}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#1C1F22]">
                    {estimate.tierName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5B6168]">{estimate.clothLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopySlip}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B6168] hover:text-[#1C1F22] transition-colors cursor-pointer shrink-0"
                >
                  {copiedSlip ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7A5C43]" aria-hidden="true" />
                      <span className="text-[#7A5C43]">Slip copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy slip</span>
                    </>
                  )}
                </button>
              </div>

              {/* Dynamic Chalk-on-Worsted Pattern Blueprint */}
              <TailorBlueprintSvg
                cut={houseCut}
                category={selectedTier.category}
                clothName={activeClothName}
              />

              <dl className="divide-y divide-[#1C1F22]/12 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5B6168]">Making charge (tailoring labour)</dt>
                  <dd className="font-medium text-[#1C1F22] tabular-nums">
                    {formatINR(estimate.makingChargeINR)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5B6168]">Cloth meterage cost</dt>
                  <dd className="font-medium text-[#1C1F22] tabular-nums">
                    {estimate.isClientOwnCloth ? '₹0 (Client cloth)' : formatINR(estimate.clothCostINR)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5B6168]">Taxable subtotal</dt>
                  <dd className="font-medium text-[#1C1F22] tabular-nums">
                    {formatINR(estimate.subtotalINR)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5B6168]">GST ({estimate.gstRatePercent}%)</dt>
                  <dd className="font-medium text-[#1C1F22] tabular-nums">
                    {formatINR(estimate.gstAmountINR)}
                  </dd>
                </div>
                <div className="pt-3.5 flex justify-between gap-4 text-base">
                  <dt className="font-serif text-xl text-[#1C1F22]">Total inclusive of GST</dt>
                  <dd className="font-serif text-2xl font-medium text-[#132238] tabular-nums">
                    {formatINR(estimate.totalINR)}
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-[#5B6168] border-t border-[#1C1F22]/10 pt-3.5">
                {estimate.gstExplanation}
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onCarryDocketToBooking(docket)}
                className="tactile-btn-dark w-full inline-flex items-center justify-center gap-2 rounded-lg py-3 px-5 text-sm font-medium text-[#F4F2ED] cursor-pointer"
              >
                <span>Carry cutting docket to sitting</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Mumbai Wedding-Season & Muhurat Lead-Time Guidance */}
      <section aria-labelledby="wedding-guidance-heading" className="pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
              Honest turnaround · No artificial urgency
            </p>
            <h2
              id="wedding-guidance-heading"
              className="font-serif text-3xl text-[#1C1F22] [text-wrap:balance]"
            >
              Mumbai wedding-season &amp; fitting timeline
            </h2>
            <p className="text-sm leading-[1.7] text-[#5B6168]">
              We do not display countdown banners or invent &ldquo;last 2 slots&rdquo; alerts.
              Instead, choose your target month below to see realistic lead times for{' '}
              <span className="text-[#1C1F22] font-medium">{selectedTier.name}</span>—including
              our 10–12 week guidance ahead of November–February and April–May weddings.
            </p>

            <div className="pt-2">
              <label
                htmlFor="target-event-month"
                className="block text-xs font-medium text-[#5B6168]"
              >
                Target wearing or wedding month
              </label>
              <select
                id="target-event-month"
                value={targetMonth}
                onChange={(e) => setTargetMonth(e.target.value as MonthName)}
                className="mt-2 w-full max-w-xs rounded-lg border border-[#1C1F22]/20 bg-[#F4F2ED] px-3.5 py-2.5 text-sm text-[#1C1F22]"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-7 island-showroom rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1C1F22]/10 pb-5">
              <div>
                <p className="text-xs text-[#7A5C43]">
                  {leadGuidance.isWeddingPeak
                    ? 'Mumbai muhurat & wedding calendar'
                    : 'Standard studio calendar'}
                </p>
                <p className="mt-1 font-serif text-3xl text-[#1C1F22] tabular-nums">
                  {leadGuidance.recommendedWeeksMin}–{leadGuidance.recommendedWeeksMax} weeks
                </p>
              </div>
              <p className="text-xs text-[#5B6168]">
                Target month: <span className="text-[#1C1F22] font-medium">{targetMonth}</span>
              </p>
            </div>

            <p className="mt-5 text-sm leading-[1.68] text-[#1C1F22]/90">
              {leadGuidance.seasonNote}
            </p>

            <ol className="mt-6 space-y-3 border-t border-[#1C1F22]/10 pt-5">
              {leadGuidance.fittingStages.map((stage, idx) => (
                <li key={stage} className="flex items-baseline gap-4 text-sm text-[#5B6168]">
                  <span className="text-xs font-medium text-[#7A5C43] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="text-[#1C1F22]">{stage}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
