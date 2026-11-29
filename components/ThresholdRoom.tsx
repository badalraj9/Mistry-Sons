'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { COMMISSION_TIERS, formatINR, type RoomId, type SittingType } from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';
import EditorialImage from './EditorialImage';
import JacketAnatomySection from './JacketAnatomySection';

interface ThresholdRoomProps {
  onNavigate: (room: RoomId) => void;
  onStartSitting: (type: SittingType) => void;
}

export default function ThresholdRoom({
  onNavigate,
  onStartSitting,
}: ThresholdRoomProps) {
  const coreTiers = COMMISSION_TIERS.slice(0, 3);

  return (
    <div>
      {/* SECTION 1: Seamless Floating Hero Showroom Island */}
      <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-6 lg:px-10">
        <div className="island-hero-frame relative min-h-[72vh] lg:min-h-[78vh] flex items-end overflow-hidden rounded-xl bg-[#1C1F22]">
          <Image
            src={HOUSE_IMAGES.heroTailorChalk}
            alt="Master tailor chalking dark charcoal worsted wool on a Burma teak cutting table in South Mumbai"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          {/* Measured scrim ensuring WCAG AAA contrast across bottom-left typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1C1F22]/88 via-[#1C1F22]/40 to-[#1C1F22]/15"
          />

          <div className="relative z-10 w-full px-6 pb-12 pt-28 sm:px-10 sm:pb-16 lg:px-14 lg:pb-18">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.12] tracking-tight text-[#F4F2ED] [text-wrap:balance]">
                Tailoring cut for quiet rooms and coastal heat
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-[1.65] text-[#E7E2D8] max-w-[56ch]">
                An unhurried bespoke and made-to-measure house in Ballard Estate, Mumbai—built on
                open-weave tropical wool, hand-padded canvas, and transparent cloth billing.
              </p>

              {/* Two quiet tactile doors */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('commissions')}
                  className="tactile-btn-linen inline-flex items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-medium text-[#1C1F22] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Commissions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('circle')}
                  className="tactile-btn-dark inline-flex items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-medium text-[#F4F2ED] cursor-pointer whitespace-nowrap"
                >
                  <span>The Patron Circle</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Operational Utility Ribbon — grounded on Chalk Linen canvas */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#1C1F22]/10 pb-4 text-xs text-[#5B6168]">
          <p>
            <span className="text-[#1C1F22] font-medium">Wakefield House, Ballard Estate</span>
            <span aria-hidden="true" className="mx-2 text-[#7A5C43]/60">
              ·
            </span>
            <span>Tue – Sat, 10:30 AM – 6:30 PM</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-2">
            <span>Private Patron Salon after 6:30 PM</span>
            <span aria-hidden="true" className="text-[#7A5C43]/60">
              ·
            </span>
            <span>Four commissions per cutter weekly</span>
            <span aria-hidden="true" className="text-[#7A5C43]/60">
              ·
            </span>
            <button
              type="button"
              onClick={() => onStartSitting('studio-mtm')}
              className="thread-link thread-link-horn text-[#132238] font-medium cursor-pointer"
            >
              Reserve a sitting
            </button>
          </p>
        </div>
      </section>

      {/* SECTION 2: The Quiet Promise (Editorial words rest calmly on the canvas; showroom photograph floats beside) */}
      <section aria-labelledby="quiet-promise-heading" className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
                Ballard Estate · Mumbai
              </p>
              <h2
                id="quiet-promise-heading"
                className="font-serif text-3xl sm:text-4xl font-normal leading-[1.2] text-[#1C1F22] [text-wrap:balance]"
              >
                Honest cloth, plain prices, and time enough to get the shoulder right
              </h2>
              <div className="space-y-4 text-base leading-[1.7] text-[#5B6168] max-w-[65ch]">
                <p>
                  Most luxury tailoring rooms in Mumbai borrow the winter weights of Savile Row
                  and add opaque mark-ups on mill books. We began Mistry &amp; Sons to work
                  differently: favouring crisp 2-ply high-twist tropical wool over fragile
                  Super 180s, and separating our making charge from the exact meterage cost of
                  your cloth.
                </p>
                <p>
                  We take at most four new commissions a week per cutter. You will never face a
                  countdown clock, a seasonal clearance sale, or an uninvited sales follow-up.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#1C1F22]/10 pt-6">
                <div>
                  <p className="font-serif text-xl text-[#1C1F22]">Mumbai climate</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5B6168]">
                    High-twist open weaves and half-lined Bemberg backs.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#1C1F22]">Making + Cloth</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5B6168]">
                    Tailoring labour and IWTO mill cloth billed as separate lines.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#1C1F22]">Two quiet doors</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5B6168]">
                    Daytime studio sittings separated from private Patron evenings.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={HOUSE_IMAGES.studioLibraryLight}
                alt="Quiet Ballard Estate tailoring fitting room with arched window light and worsted wool bolts on dark teak shelving"
                figureNumber="Fig. 1 —"
                caption="The daytime fitting room on Sprott Road, Ballard Estate. Natural north light is used to judge dark navy and charcoal cloth accurately."
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Literary Monograph Pull Quote — hairline top/bottom dividers, zero cards */}
          <blockquote className="mt-16 lg:mt-20 border-t border-b border-[#1C1F22]/10 py-10 max-w-4xl">
            <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.45] text-[#1C1F22]">
              &ldquo;A good coastal coat never announces itself across a room. You notice it three
              hours into a humid evening—when the shoulder still sits effortlessly and the wool has
              never clung once.&rdquo;
            </p>
            <footer className="mt-4 text-xs text-[#5B6168]">
              <span className="text-[#7A5C43] font-medium">Head Cutter&rsquo;s Note</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>Cutting Room, Wakefield House, Fort</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* SECTION 3: One Orchestrated Interactive Moment (3-Layer Full-Canvas Anatomy) */}
      <JacketAnatomySection onOpenCraft={() => onNavigate('craft')} />

      {/* SECTION 4: Transparent Tiers & Timelines (Prose on canvas, ledger floating as a weighted island) */}
      <section
        aria-labelledby="tiers-overview-heading"
        className="border-t border-[#1C1F22]/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
                Transparent making charges
              </p>
              <h2
                id="tiers-overview-heading"
                className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1C1F22] [text-wrap:balance]"
              >
                Every commission is priced as Making Charge plus Cloth
              </h2>
              <p className="mt-3 text-base leading-[1.68] text-[#5B6168] max-w-[65ch]">
                Bring cloth from your family trunk or choose from our Huddersfield, Biella, and
                Bhagalpur bolts. Either way, our tailoring fee remains fixed and published in
                plain sight.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('commissions')}
              className="thread-link thread-link-horn text-sm font-medium text-[#132238] self-start lg:self-end cursor-pointer whitespace-nowrap"
            >
              Open full Commission &amp; GST estimator
            </button>
          </div>

          {/* Floating Ledger Showcase Island */}
          <div className="mt-10 island-showroom rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1C1F22]/12 bg-[#EAE5DB]/60 text-xs text-[#5B6168]">
                    <th className="py-4 px-6 font-medium">Commission tier</th>
                    <th className="py-4 px-5 font-medium">Making charge</th>
                    <th className="py-4 px-5 font-medium">Typical cloth (3.25–3.5 m)</th>
                    <th className="py-4 px-5 font-medium">Fittings</th>
                    <th className="py-4 px-6 font-medium">Lead time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1F22]/10 text-sm">
                  {coreTiers.map((tier) => (
                    <tr key={tier.id} className="align-top">
                      <td className="py-5 px-6">
                        <p className="font-serif text-xl text-[#1C1F22]">{tier.name}</p>
                        <p className="mt-1 text-xs text-[#5B6168]">{tier.subtitle}</p>
                      </td>
                      <td className="py-5 px-5 font-medium text-[#1C1F22] tabular-nums whitespace-nowrap">
                        {formatINR(tier.makingChargeINR)}
                      </td>
                      <td className="py-5 px-5 text-[#5B6168] tabular-nums whitespace-nowrap">
                        {formatINR(tier.typicalClothRangeINR[0])} –{' '}
                        {formatINR(tier.typicalClothRangeINR[1])}
                      </td>
                      <td className="py-5 px-5 text-[#1C1F22] tabular-nums whitespace-nowrap">
                        {tier.fittingsCount} fittings
                      </td>
                      <td className="py-5 px-6 text-[#5B6168] tabular-nums whitespace-nowrap">
                        {tier.leadWeeksStandard[0]}–{tier.leadWeeksStandard[1]} wks
                        <span className="block text-xs text-[#7A5C43] mt-0.5">
                          {tier.leadWeeksWedding[0]}–{tier.leadWeeksWedding[1]} wks wedding season
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#5B6168]">
            Indian formalwear (Bandhgala &amp; Sherwani) and single-needle shirting—including
            transparent 5% vs 12% GST threshold rules at ₹2,500—are detailed inside{' '}
            <button
              type="button"
              onClick={() => onNavigate('commissions')}
              className="underline decoration-[#7A5C43]/60 underline-offset-4 text-[#1C1F22] hover:text-[#7A5C43] cursor-pointer"
            >
              Commissions
            </button>
            .
          </p>
        </div>
      </section>

      {/* SECTION 5: Two Quiet Doors to Book a Sitting (Floating Showroom Door Islands) */}
      <section
        aria-labelledby="sitting-split-heading"
        className="border-t border-[#1C1F22]/10 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
              By appointment only
            </p>
            <h2
              id="sitting-split-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1C1F22] [text-wrap:balance]"
            >
              Two distinct ways to sit with our cutters
            </h2>
            <p className="mt-3 text-base leading-[1.68] text-[#5B6168] max-w-[65ch]">
              We keep daytime studio appointments separate from private evening and Patron
              sittings so neither room is ever rushed or crowded.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Door 1: Studio MTM Sitting Island */}
            <div className="island-showroom rounded-xl flex flex-col justify-between p-8">
              <div>
                <p className="text-xs text-[#7A5C43]">
                  Daytime Studio · Ballard Estate · 60 minutes
                </p>
                <h3 className="mt-3 font-serif text-2xl text-[#1C1F22]">
                  Studio Made-to-Measure Sitting
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#5B6168]">
                  Review tropical worsted, hopsack, and shirting bolts in natural morning or
                  afternoon light. Includes full posture reading, cloth recommendations, and
                  an itemized written estimate with zero obligation.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#1C1F22]/10">
                <button
                  type="button"
                  onClick={() => onStartSitting('studio-mtm')}
                  className="tactile-btn-dark inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-[#F4F2ED] cursor-pointer"
                >
                  <span>Book a Studio Sitting</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Door 2: Private Evening / Home Sitting Dark Island */}
            <div className="island-showroom-dark rounded-xl flex flex-col justify-between p-8 text-[#F4F2ED]">
              <div>
                <p className="text-xs text-[#C6A482]">
                  Private Salon or Residence · Bespoke &amp; Patron Circle · 90 minutes
                </p>
                <h3 className="mt-3 font-serif text-2xl text-[#F4F2ED]">
                  Private Evening or Home Sitting
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#B8C1CE]">
                  Reserved after 6:30 PM at our closed Ballard Estate salon—or hosted at your
                  residence across South Mumbai, Worli, or Bandra—with our head cutter and
                  selected bunch books.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#F4F2ED]/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onStartSitting('private-bespoke')}
                  className="tactile-btn-linen inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-[#132238] cursor-pointer"
                >
                  <span>Request Private Sitting</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('circle')}
                  className="thread-link thread-link-horn text-sm text-[#C6A482] cursor-pointer"
                >
                  Enter The Patron Circle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
