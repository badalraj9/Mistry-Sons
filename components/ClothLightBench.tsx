'use client';

import { useState, type PointerEvent } from 'react';
import { ArrowRight, Search, Sun, CloudRain, Lamp } from 'lucide-react';
import {
  STUDIO_LIGHT_PRESETS,
  formatINR,
  type FabricSwatch,
  type StudioLightMode,
} from '@/lib/tailoring';

interface ClothLightBenchProps {
  swatch: FabricSwatch;
  onCommissionWithCloth: (swatchId: string) => void;
}

const LIGHT_ICONS: Record<StudioLightMode, typeof Sun> = {
  daylight: Sun,
  monsoon: CloudRain,
  chandelier: Lamp,
};

export default function ClothLightBench({
  swatch,
  onCommissionWithCloth,
}: ClothLightBenchProps) {
  const [lightMode, setLightMode] = useState<StudioLightMode>('daylight');
  const [loupeLocked, setLoupeLocked] = useState(false);
  const [hoveringPlate, setHoveringPlate] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 58, y: 48 });

  const activeLight =
    STUDIO_LIGHT_PRESETS.find((preset) => preset.id === lightMode) ??
    STUDIO_LIGHT_PRESETS[0];

  const showLoupe = loupeLocked || hoveringPlate;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(16, Math.min(84, ((e.clientY - rect.top) / rect.height) * 100));
    setLensPos({ x: xPct, y: yPct });
  };

  const lightFilterClass =
    lightMode === 'daylight'
      ? 'studio-light-daylight'
      : lightMode === 'monsoon'
        ? 'studio-light-monsoon'
        : 'studio-light-chandelier';

  const lightGlazeClass =
    lightMode === 'daylight'
      ? 'bg-gradient-to-br from-white/14 via-transparent to-[#1C1F22]/12'
      : lightMode === 'monsoon'
        ? 'bg-gradient-to-br from-[#CBD6E2]/18 via-transparent to-[#1C1F22]/22'
        : 'bg-gradient-to-br from-[#F2C98A]/26 via-[#C6A482]/10 to-[#0C1422]/38';

  const climateGauges = [
    { label: 'Airflow & breathability', value: swatch.tactileProfile.breathability },
    { label: 'Humidity crease recovery', value: swatch.tactileProfile.creaseRecovery },
    { label: 'Natural drape fluidity', value: swatch.tactileProfile.drapeFluidity },
  ];

  return (
    <aside
      aria-label="Selected cloth light-box and specification"
      className="lg:col-span-5 island-showroom-warm rounded-xl p-6 sm:p-7 space-y-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-[#7A5C43]">{swatch.mumbaiClimateRating}</p>
          <h3 className="mt-1 font-serif text-2xl text-[#1C1F22]">{swatch.name}</h3>
          <p className="mt-0.5 text-xs text-[#5B6168]">{swatch.millAndOrigin}</p>
        </div>

        <button
          type="button"
          aria-pressed={loupeLocked}
          onClick={() => setLoupeLocked((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            loupeLocked
              ? 'tactile-btn-horn text-[#F4F2ED]'
              : 'tactile-btn-linen text-[#1C1F22]'
          }`}
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{loupeLocked ? '2.5× Loupe On' : '2.5× Loupe'}</span>
        </button>
      </div>

      {/* Studio Light-Box Switcher */}
      <div>
        <div
          role="radiogroup"
          aria-label="Studio inspection lighting"
          className="island-inset grid grid-cols-3 gap-1 rounded-lg p-1"
        >
          {STUDIO_LIGHT_PRESETS.map((preset) => {
            const Icon = LIGHT_ICONS[preset.id];
            const active = preset.id === lightMode;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setLightMode(preset.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'tactile-btn-dark text-[#F4F2ED]'
                    : 'text-[#5B6168] hover:text-[#1C1F22]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{preset.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Optical Light-Box Plate with Pointer-Tracked Brass Loupe */}
      <div
        onPointerEnter={() => setHoveringPlate(true)}
        onPointerLeave={() => setHoveringPlate(false)}
        onPointerMove={handlePointerMove}
        className="relative h-40 w-full overflow-hidden rounded-lg border border-[#1C1F22]/15 cursor-crosshair select-none"
      >
        <div
          className={`h-full w-full ${swatch.weaveClass} ${lightFilterClass} transition-all duration-300`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${lightGlazeClass} transition-all duration-300`}
        />

        {/* Optical Linen-Tester Magnifying Loupe (2.5x scaled weave preview) */}
        {showLoupe && (
          <div
            aria-hidden="true"
            style={{
              left: `${lensPos.x}%`,
              top: `${lensPos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="optical-loupe-ring pointer-events-none absolute h-24 w-24 overflow-hidden rounded-full transition-opacity duration-200"
          >
            <div
              className={`h-full w-full ${swatch.weaveClass} ${lightFilterClass}`}
              style={{
                transform: 'scale(2.6)',
                transformOrigin: `${lensPos.x}% ${lensPos.y}%`,
              }}
            />
            <div className="absolute inset-0 bg-radial from-white/12 via-transparent to-[#132238]/22" />
            <div className="absolute inset-x-3 top-1/2 h-px bg-[#C6A482]/45" />
            <div className="absolute inset-y-3 left-1/2 w-px bg-[#C6A482]/45" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-[11px] text-[#F4F2ED]/90 drop-shadow-sm">
          <span className="bg-[#1C1F22]/65 backdrop-blur-xs rounded px-2 py-0.5 tabular-nums">
            {activeLight.label} ({activeLight.kelvin})
          </span>
          <span className="bg-[#1C1F22]/65 backdrop-blur-xs rounded px-2 py-0.5 hidden sm:inline">
            {showLoupe ? '2.5× Weave Inspection' : 'Glide to inspect weave'}
          </span>
        </div>
      </div>

      {/* Live Light Behaviour Observation */}
      <p className="text-xs leading-[1.65] text-[#1C1F22]/90 border-b border-[#1C1F22]/10 pb-4">
        <span className="font-medium text-[#7A5C43]">{activeLight.shortLabel}: </span>
        {swatch.tactileProfile.lightNotes[lightMode]}
      </p>

      {/* Architectural Hand-Feel & Climate Rule Gauges */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-3 text-xs">
          <span className="text-[#5B6168]">Hand-feel</span>
          <span className="text-right font-medium text-[#1C1F22]">
            {swatch.tactileProfile.handFeel}
          </span>
        </div>

        <div className="space-y-2.5 pt-1">
          {climateGauges.map((gauge) => (
            <div key={gauge.label} className="space-y-1">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-[#5B6168]">{gauge.label}</span>
                <span className="text-[#1C1F22] tabular-nums font-medium">
                  {gauge.value}/100
                </span>
              </div>
              <div className="h-1 w-full rounded-full bg-[#1C1F22]/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#7A5C43] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left"
                  style={{ transform: `scaleX(${gauge.value / 100})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Provenance & Meterage Ledger */}
      <dl className="divide-y divide-[#1C1F22]/10 border-t border-[#1C1F22]/10 text-sm">
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#5B6168]">Composition</dt>
          <dd className="text-right text-[#1C1F22]">{swatch.composition}</dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#5B6168]">Weight &amp; ply</dt>
          <dd className="text-right text-[#1C1F22] tabular-nums">
            {swatch.gsm} GSM · {swatch.ply}
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#5B6168]">Cloth rate</dt>
          <dd className="text-right font-medium text-[#1C1F22] tabular-nums">
            {formatINR(swatch.pricePerMeterINR)} per metre
          </dd>
        </div>
      </dl>

      <p className="text-xs leading-relaxed text-[#5B6168]">
        <span className="font-medium text-[#1C1F22]">IWTO Labeling Honesty: </span>
        {swatch.iwtoLabelNote}
      </p>

      <button
        type="button"
        onClick={() => onCommissionWithCloth(swatch.id)}
        className="tactile-btn-dark w-full inline-flex items-center justify-center gap-2 rounded-lg py-3 px-4 text-sm font-medium text-[#F4F2ED] cursor-pointer"
      >
        <span>Price a commission with this cloth</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
