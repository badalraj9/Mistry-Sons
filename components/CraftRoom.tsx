'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CANVAS_COMPARISON,
  FABRIC_SWATCHES,
  formatINR,
  type FabricSwatch,
  type RoomId,
} from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';
import EditorialImage from './EditorialImage';
import ClothLightBench from './ClothLightBench';

interface CraftRoomProps {
  onNavigate: (room: RoomId) => void;
  onCommissionWithCloth: (swatchId: string) => void;
}

export default function CraftRoom({
  onNavigate,
  onCommissionWithCloth,
}: CraftRoomProps) {
  const [openCanvasId, setOpenCanvasId] = useState<string>('full-canvas');
  const [inspectedSwatchId, setInspectedSwatchId] = useState<string>(FABRIC_SWATCHES[0].id);

  const inspectedSwatch: FabricSwatch =
    FABRIC_SWATCHES.find((s) => s.id === inspectedSwatchId) ?? FABRIC_SWATCHES[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Room Intro */}
      <header className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end border-b border-[#1C1F22]/12 pb-16">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            Room 02 · The Craft
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.15] text-[#1C1F22] [text-wrap:balance]">
            Why tropical twist and floating canvas outlast luxury labels
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#5B6168] max-w-[65ch]">
            A bespoke house earns trust before a tape measure is ever lifted—by explaining in
            plain English what sits inside your jacket, how fibers behave in coastal monsoon air,
            and where every rupee of your commission goes.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={HOUSE_IMAGES.canvasCraftDetail}
            alt="Macro detail of hand pad-stitched natural horsehair canvas beneath charcoal worsted cloth"
            figureNumber="Fig. 3 —"
            caption="Unbleached horsehair Hymo canvas pad-stitched by hand with silk basting thread; zero heat-bonded adhesive."
            aspectClass="aspect-[4/3]"
            priority
          />
        </div>
      </header>

      {/* SECTION A: Canvas Layer Accordion */}
      <section aria-labelledby="canvas-comparison-heading" className="py-16 lg:py-20 border-b border-[#1C1F22]/12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="canvas-comparison-heading"
              className="font-serif text-3xl font-normal text-[#1C1F22] [text-wrap:balance]"
            >
              Full canvas, half canvas, and fused interlining
            </h2>
            <p className="mt-4 text-sm leading-[1.68] text-[#5B6168]">
              Open each construction method below to compare breathability, dry-cleaning
              resilience, and honest trade-offs.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#1C1F22]/12 divide-y divide-[#1C1F22]/12">
            {CANVAS_COMPARISON.map((item) => {
              const isOpen = openCanvasId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCanvasId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#1C1F22] group-hover:text-[#7A5C43] transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#5B6168]">{item.verdict}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#7A5C43] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-7 pt-1 space-y-5">
                      <p className="text-sm leading-[1.7] text-[#1C1F22]/90 max-w-[66ch]">
                        {item.explanation}
                      </p>

                      <dl className="rounded-lg bg-[#EAE5DC]/75 border border-[#1C1F22]/8 grid grid-cols-1 sm:grid-cols-3 gap-5 p-5 text-xs">
                        <div>
                          <dt className="text-[#5B6168]">Mumbai breathability</dt>
                          <dd className="mt-1.5 text-[#1C1F22] leading-relaxed">
                            {item.breathability}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#5B6168]">Expected longevity</dt>
                          <dd className="mt-1.5 text-[#1C1F22] leading-relaxed">
                            {item.longevity}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#5B6168]">Studio availability</dt>
                          <dd className="mt-1.5 text-[#1C1F22] leading-relaxed">
                            {item.availability}
                          </dd>
                        </div>
                      </dl>

                      <p className="text-xs leading-relaxed text-[#5B6168] max-w-[66ch]">
                        <span className="font-medium text-[#7A5C43]">Honest note: </span>
                        {item.honestCaveat}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION B: Tactile Swatch Inspect (High-Twist Tropical Wool vs Super 180s) */}
      <section aria-labelledby="swatch-inspect-heading" className="py-16 lg:py-20 border-b border-[#1C1F22]/12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
              Cloth library · Tactile inspection
            </p>
            <h2
              id="swatch-inspect-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#1C1F22] [text-wrap:balance]"
            >
              Why high-twist 260 GSM wool beats fragile Super 180s in Mumbai
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#5B6168] max-w-[66ch]">
              High &ldquo;Super&rdquo; numbers measure fiber fineness, not quality. In 80% coastal
              humidity, ultra-fine Super 180s yarns crease deeply and wear glossy at the elbows.
              Select any swatch below to inspect its weight, yarn ply, and IWTO mill provenance.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Grounded Swatch Selection Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FABRIC_SWATCHES.slice(0, 6).map((swatch) => {
              const isSelected = swatch.id === inspectedSwatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setInspectedSwatchId(swatch.id)}
                  className={`group text-left rounded-xl p-4 border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#EAE5DC]/90 border-[#7A5C43]'
                      : 'bg-[#F4F2ED] border-[#1C1F22]/10 hover:border-[#7A5C43]/50'
                  }`}
                >
                  {/* Macro weave preview — gentle 1.03x GPU transform on hover */}
                  <div className="h-24 w-full overflow-hidden rounded-lg border border-[#1C1F22]/10">
                    <div
                      className={`h-full w-full ${swatch.weaveClass} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="mt-3.5">
                    <p className="font-serif text-xl text-[#1C1F22]">{swatch.name}</p>
                    <p className="mt-1 text-xs text-[#5B6168] tabular-nums">
                      {swatch.gsm} GSM · {swatch.ply} · {formatINR(swatch.pricePerMeterINR)}/m
                    </p>
                    <p className="mt-1.5 text-xs text-[#7A5C43]">
                      {swatch.mumbaiClimateRating}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Swatch Studio Light-Box & Optical Loupe Floating Island (5 cols) */}
          <ClothLightBench
            swatch={inspectedSwatch}
            onCommissionWithCloth={onCommissionWithCloth}
          />
        </div>
      </section>

      {/* SECTION C: Making Charge + Cloth Philosophy */}
      <section aria-labelledby="making-cloth-heading" className="pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              src={HOUSE_IMAGES.tropicalWoolDrape}
              alt="Three draped bolts of charcoal tropical wool, midnight barathea, and ivory tussar silk with burnished horn buttons"
              figureNumber="Fig. 4 —"
              caption="High-twist charcoal tropical wool, midnight barathea evening cloth, and handspun Bhagalpur tussar silk beside natural buffalo horn buttons."
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
              The transparent ledger
            </p>
            <h2
              id="making-cloth-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1F22] [text-wrap:balance]"
            >
              Our Making Charge + Cloth rule
            </h2>
            <div className="space-y-4 text-base leading-[1.7] text-[#5B6168] max-w-[65ch]">
              <p>
                Traditional luxury boutiques bundle fabric and tailoring into one opaque price,
                quietly charging a ₹90,000 markup on a ₹28,000 bolt of wool. We do the opposite.
              </p>
              <p>
                Your invoice always carries two separate lines: our fixed making charge—which
                pays our cutters, coatmakers, and trouser-makers fairly on full-time salaries—and
                the exact mill meterage cost of the cloth you pick. You are equally welcome to
                bring your own cloth (CMT) with zero surcharge.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-6">
              <button
                type="button"
                onClick={() => onNavigate('commissions')}
                className="thread-link thread-link-horn text-sm font-medium text-[#132238] cursor-pointer"
              >
                Inspect commission tiers &amp; GST breakdown
              </button>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="thread-link thread-link-horn text-sm font-medium text-[#7A5C43] cursor-pointer"
              >
                Book a cloth-review sitting
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
