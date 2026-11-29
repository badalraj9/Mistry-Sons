'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { JACKET_ANATOMY_LAYERS, type JacketAnatomyLayer } from '@/lib/tailoring';
import { HOUSE_IMAGES } from '@/lib/house-images';

interface JacketAnatomySectionProps {
  onOpenCraft: () => void;
}

export default function JacketAnatomySection({ onOpenCraft }: JacketAnatomySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedLayerId, setSelectedLayerId] = useState<JacketAnatomyLayer['id']>('canvas');
  const [comparisonMode, setComparisonMode] = useState<'unfused' | 'fused'>('unfused');
  const [peelDepth, setPeelDepth] = useState<number>(60);

  // Single signature scroll-linked sequence: smoothly peels back the 3 layers on scroll
  // Strictly animates GPU-composited transform & opacity only.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 35%'],
  });

  const outerOffsetY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const outerOffsetX = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const canvasOffsetY = useTransform(scrollYProgress, [0, 1], [0, 3]);
  const liningOffsetY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const liningOffsetX = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const activeLayer =
    JACKET_ANATOMY_LAYERS.find((layer) => layer.id === selectedLayerId) ??
    JACKET_ANATOMY_LAYERS[1];

  const isFusedMode = comparisonMode === 'fused';
  // Manual peel offset (0 when fused because glue bonds outer wool to interlining)
  const peelRatio = isFusedMode ? 0 : peelDepth / 100;
  const manualOuterShift = Math.round(-14 * peelRatio);
  const manualLiningShift = Math.round(16 * peelRatio);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="jacket-anatomy-heading"
      className="border-t border-[#1C1F22]/10 py-20 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7A5C43]">
            Full-canvas architecture
          </p>
          <h2
            id="jacket-anatomy-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1F22] [text-wrap:balance]"
          >
            Three unbonded layers built for Mumbai humidity
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#5B6168] max-w-[65ch]">
            A suit feels heavy in coastal heat not because of wool alone, but because factory
            fusing seals plastic glue behind the chest. Peel back the layers or compare against
            fused ready-to-wear construction.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Single Floating Showroom Stage for layered cross-section */}
          <div className="lg:col-span-7">
            <div className="island-showroom rounded-xl p-4 sm:p-6 space-y-4">
              {/* Top Mode Switcher: Unfused Full Canvas vs Factory Fused */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Compare internal chest construction"
                  className="island-inset inline-flex items-center gap-1 rounded-lg p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isFusedMode}
                    onClick={() => setComparisonMode('unfused')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      !isFusedMode
                        ? 'tactile-btn-dark text-[#F4F2ED]'
                        : 'text-[#5B6168] hover:text-[#1C1F22]'
                    }`}
                  >
                    Mistry Full Canvas
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isFusedMode}
                    onClick={() => setComparisonMode('fused')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isFusedMode
                        ? 'tactile-btn-horn text-[#F4F2ED]'
                        : 'text-[#5B6168] hover:text-[#1C1F22]'
                    }`}
                  >
                    Factory Fused (Comparison)
                  </button>
                </div>

                <span className="text-xs text-[#5B6168]">
                  {isFusedMode
                    ? 'Heat-bonded glue barrier · Trapped heat'
                    : 'Free-hanging layers · Open coastal airflow'}
                </span>
              </div>

              {/* Layered Specimen Tray */}
              <div className="relative mx-auto min-h-[370px] sm:min-h-[420px] rounded-lg bg-[#E9E4DA]/75 border border-[#1C1F22]/7 p-4 sm:p-6 flex items-center justify-center overflow-hidden">
                {/* Layer 03: Bemberg Cupro Lining */}
                <motion.button
                  type="button"
                  onClick={() => setSelectedLayerId('lining')}
                  aria-pressed={selectedLayerId === 'lining'}
                  animate={{
                    translateX: manualLiningShift,
                    translateY: manualLiningShift,
                  }}
                  style={
                    prefersReducedMotion || isFusedMode
                      ? undefined
                      : { x: liningOffsetX, y: liningOffsetY }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute bottom-3 right-3 sm:bottom-4 sm:right-5 w-[78%] h-[215px] sm:h-[248px] rounded-lg text-left border transition-colors duration-200 cursor-pointer overflow-hidden shadow-sm ${
                    selectedLayerId === 'lining'
                      ? 'z-30 border-[#7A5C43] ring-1 ring-[#7A5C43]'
                      : 'z-10 border-[#1C1F22]/12 opacity-95 hover:opacity-100'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D8D9DC] via-[#CFD2D6] to-[#BFC4CA]" />
                  <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-5 bg-gradient-to-t from-[#1C1F22]/85 via-[#1C1F22]/25 to-transparent text-[#F4F2ED]">
                    <span className="text-xs tracking-wide text-[#E7E2D8]">
                      Layer 03 · {isFusedMode ? 'Synthetic Polyester Backing' : 'Breathable Backing'}
                    </span>
                    <span className="font-serif text-lg sm:text-xl">
                      {isFusedMode ? 'Sealed Full-Back Lining' : 'Half-Lined Bemberg Cupro'}
                    </span>
                  </div>
                </motion.button>

                {/* Layer 02: Floating Horsehair Hymo Canvas OR Glue Interlining Barrier */}
                <motion.button
                  type="button"
                  onClick={() => setSelectedLayerId('canvas')}
                  aria-pressed={selectedLayerId === 'canvas'}
                  animate={{
                    scale: isFusedMode ? 0.98 : 1,
                    translateY: isFusedMode ? -14 : 0,
                  }}
                  style={
                    prefersReducedMotion || isFusedMode
                      ? undefined
                      : { y: canvasOffsetY }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative w-[78%] h-[215px] sm:h-[244px] rounded-lg text-left border transition-colors duration-200 cursor-pointer overflow-hidden shadow-md ${
                    selectedLayerId === 'canvas'
                      ? 'z-30 border-[#7A5C43] ring-1 ring-[#7A5C43]'
                      : 'z-20 border-[#1C1F22]/18 hover:border-[#7A5C43]/60'
                  }`}
                >
                  {isFusedMode ? (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7A5C43]/40 via-[#4B4642] to-[#2B2826]" />
                  ) : (
                    <Image
                      src={HOUSE_IMAGES.canvasCraftDetail}
                      alt="Hand pad-stitched horsehair canvas between charcoal wool and Bemberg lining"
                      fill
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  )}
                  <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-5 bg-gradient-to-t from-[#1C1F22]/88 via-[#1C1F22]/30 to-transparent text-[#F4F2ED]">
                    <span className="text-xs tracking-wide text-[#C6A482]">
                      Layer 02 · {isFusedMode ? 'Heat-Pressed Adhesive Sheet' : 'Hand Pad-Stitched Core'}
                    </span>
                    <span className="font-serif text-lg sm:text-xl">
                      {isFusedMode
                        ? 'Fused Resin Glue (Sealed to Cloth)'
                        : 'Floating Horsehair Hymo Canvas'}
                    </span>
                  </div>
                </motion.button>

                {/* Layer 01: Outer High-Twist Worsted Cloth */}
                <motion.button
                  type="button"
                  onClick={() => setSelectedLayerId('outer')}
                  aria-pressed={selectedLayerId === 'outer'}
                  animate={{
                    translateX: isFusedMode ? 12 : manualOuterShift,
                    translateY: isFusedMode ? 22 : manualOuterShift,
                  }}
                  style={
                    prefersReducedMotion || isFusedMode
                      ? undefined
                      : { x: outerOffsetX, y: outerOffsetY }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute top-3 left-3 sm:top-4 sm:left-5 w-[78%] h-[205px] sm:h-[232px] rounded-lg text-left border transition-colors duration-200 cursor-pointer overflow-hidden shadow-sm ${
                    selectedLayerId === 'outer'
                      ? 'z-30 border-[#7A5C43] ring-1 ring-[#7A5C43]'
                      : 'z-20 border-[#F4F2ED]/18 opacity-95 hover:opacity-100'
                  }`}
                >
                  <div className="absolute inset-0 weave-high-twist" />
                  <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5 bg-gradient-to-b from-[#1C1F22]/80 via-transparent to-[#1C1F22]/45 text-[#F4F2ED]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="block text-xs tracking-wide text-[#C6A482]">
                          Layer 01 · Outer Cloth
                        </span>
                        <p className="font-serif text-lg sm:text-xl leading-snug">
                          Outer High-Twist Worsted
                        </p>
                      </div>
                      <span className="text-xs text-[#E7E2D8]/85 tabular-nums whitespace-nowrap shrink-0">
                        260 GSM · 2-Ply
                      </span>
                    </div>
                    <span className="text-xs text-[#E7E2D8]/85">
                      {isFusedMode
                        ? 'Glued shut — cannot slip during pinch test'
                        : '0% Fusible Glue · Passes the 3-layer pinch test'}
                    </span>
                  </div>
                </motion.button>
              </div>

              {/* Tactile Layer Peel Depth Slider */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1F22]/10 pt-3.5 text-xs">
                <label
                  htmlFor="anatomy-peel-slider"
                  className="text-[#5B6168] font-medium whitespace-nowrap"
                >
                  {isFusedMode ? 'Layers locked by heat adhesive' : 'Peel cross-section'}
                </label>
                <div className="flex items-center gap-3 flex-1 max-w-xs">
                  <span className="text-[#5B6168]">Assembled</span>
                  <input
                    id="anatomy-peel-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={isFusedMode ? 0 : peelDepth}
                    disabled={isFusedMode}
                    onChange={(e) => setPeelDepth(Number(e.target.value))}
                    className="tactile-range w-full disabled:opacity-40"
                  />
                  <span className="text-[#1C1F22]">Dissected</span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#5B6168]">
              Fig. 2 — Select any layer above or toggle Factory Fused to see why unbonded horsehair
              canvas breathes through coastal humidity.
            </p>
          </div>

          {/* Right 5 columns: Grounded canvas reading placard (words breathe on the linen field) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div
              role="tablist"
              aria-label="Inspect full-canvas jacket layers"
              className="border-t border-[#1C1F22]/12"
            >
              {JACKET_ANATOMY_LAYERS.map((layer) => {
                const isSelected = layer.id === selectedLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`w-full text-left py-4 px-3.5 border-b border-[#1C1F22]/12 transition-colors duration-200 cursor-pointer flex items-baseline justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#EAE5DC]/75 text-[#1C1F22]'
                        : 'bg-transparent text-[#5B6168] hover:text-[#1C1F22] hover:bg-[#EAE5DC]/35'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="text-xs text-[#7A5C43] tabular-nums whitespace-nowrap shrink-0">
                        {layer.indexLabel}
                      </span>
                      <span className="font-serif text-lg sm:text-xl leading-snug text-[#1C1F22]">
                        {layer.title}
                      </span>
                    </div>
                    <span className="text-xs whitespace-nowrap shrink-0">
                      {isSelected ? 'Inspecting' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-xs text-[#5B6168]">Material specification</p>
                <p className="mt-1 text-base font-medium text-[#1C1F22]">
                  {activeLayer.material}
                </p>
                <p className="mt-0.5 text-sm text-[#7A5C43]">{activeLayer.weightSpec}</p>
              </div>

              <div>
                <p className="text-xs text-[#5B6168]">Why it matters in Mumbai</p>
                <p className="mt-1.5 text-sm leading-[1.68] text-[#1C1F22]/90">
                  {activeLayer.mumbaiBenefit}
                </p>
              </div>

              <div className="border-t border-[#1C1F22]/10 pt-4">
                <p className="text-xs text-[#5B6168]">Cutting-table detail</p>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#5B6168]">
                  {activeLayer.craftNote}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenCraft}
                  className="thread-link thread-link-horn text-sm font-medium text-[#132238] cursor-pointer"
                >
                  Read the complete Craft &amp; Cloth guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
