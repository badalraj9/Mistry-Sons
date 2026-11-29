'use client';

import type { CommissionCategory, HouseCutSelection } from '@/lib/tailoring';

interface TailorBlueprintSvgProps {
  cut: HouseCutSelection;
  category: CommissionCategory;
  clothName: string;
}

/**
 * Hairline architectural chalk-on-charcoal pattern draft that updates live
 * with the client's shoulder, lapel/collar, lining cutaway, and trouser pleat choices.
 */
export default function TailorBlueprintSvg({
  cut,
  category,
  clothName,
}: TailorBlueprintSvgProps) {
  const isShirting = category === 'shirting';
  const isMandarin = cut.lapel === 'mandarin-bandhgala' || category === 'indian';
  const isPeak = !isMandarin && cut.lapel === 'evening-peak';
  const isRopeShoulder = cut.shoulder === 'ballard-rope';

  const liningBottomY =
    cut.lining === 'quarter-skeleton' ? 88 : cut.lining === 'half-bemberg' ? 128 : 210;

  return (
    <div className="rounded-lg bg-[#1A2431] border border-[#1C1F22]/20 p-4 sm:p-5 text-[#F4F2ED]">
      <div className="flex items-baseline justify-between gap-3 border-b border-[#F4F2ED]/12 pb-3 text-xs">
        <span className="font-serif text-sm text-[#F4F2ED]">
          Cutting-Table Pattern Draft
        </span>
        <span className="text-[#C6A482] truncate max-w-[200px]">{clothName}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 flex justify-center">
          <svg
            viewBox="0 0 260 245"
            role="img"
            aria-label={`Tailoring chalk pattern draft showing ${cut.shoulder}, ${cut.lapel}, and ${cut.lining}`}
            className="w-full max-w-[250px] h-auto"
          >
            {/* Subtle pattern-paper drafting grid */}
            <defs>
              <pattern
                id="chalk-grid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(244,242,237,0.06)"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>
            <rect width="260" height="245" rx="6" fill="url(#chalk-grid)" />

            {/* Centre plumb line */}
            <line
              x1="130"
              y1="14"
              x2="130"
              y2="232"
              stroke="rgba(198,164,130,0.32)"
              strokeWidth="0.8"
              strokeDasharray="3 3"
            />

            {isShirting ? (
              <g stroke="#F4F2ED" fill="none" strokeWidth="1.25">
                {/* Single-needle tailored shirt draft */}
                <path d="M 104 34 Q 130 48 156 34" stroke="#C6A482" strokeWidth="1.4" />
                <path d="M 104 34 L 54 54 L 38 142 L 60 146 L 72 86 L 72 214 Q 130 226 188 214 L 188 86 L 200 146 L 222 142 L 206 54 L 156 34" />
                {/* Spread collar points */}
                <path d="M 104 34 L 116 62 L 130 48 L 144 62 L 156 34" stroke="#F4F2ED" />
                {/* Placket & mother-of-pearl buttons */}
                <line x1="125" y1="50" x2="125" y2="218" stroke="rgba(244,242,237,0.4)" strokeWidth="0.8" />
                <line x1="135" y1="50" x2="135" y2="218" stroke="rgba(244,242,237,0.4)" strokeWidth="0.8" />
                {[72, 102, 132, 162, 192].map((cy) => (
                  <circle key={cy} cx="130" cy={cy} r="2.2" stroke="#C6A482" strokeWidth="1" />
                ))}
                {/* Gusseted hem detail */}
                <path d="M 72 204 L 82 214 L 72 214" stroke="#C6A482" strokeWidth="0.9" />
                <path d="M 188 204 L 178 214 L 188 214" stroke="#C6A482" strokeWidth="0.9" />
              </g>
            ) : (
              <g fill="none">
                {/* Internal Bemberg Lining Cutaway Zone (right side cutaway view) */}
                <path
                  d={`M 130 38 L 186 50 L 182 ${liningBottomY} Q 156 ${liningBottomY + 10} 130 ${liningBottomY} Z`}
                  fill="rgba(198,164,130,0.16)"
                  stroke="rgba(198,164,130,0.6)"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 2.5"
                />

                {/* Unfused Floating Horsehair Canvas Stitching (left chest cutaway) */}
                <path
                  d="M 80 56 L 124 44 L 124 148 Q 98 152 80 132 Z"
                  fill="rgba(244,242,237,0.06)"
                  stroke="rgba(244,242,237,0.38)"
                  strokeWidth="0.8"
                  strokeDasharray="2 3"
                />

                {/* Outer Jacket Silhouette — Natural Spalla vs Soft Ballard Rope shoulder */}
                <path
                  d={
                    isRopeShoulder
                      ? 'M 106 32 L 54 44 C 46 46 42 54 40 66 L 34 156 L 56 158 L 66 86 L 70 218 Q 100 226 128 214 L 130 202 L 132 214 Q 160 226 190 218 L 194 86 L 204 158 L 226 156 L 220 66 C 218 54 214 46 206 44 L 154 32'
                      : 'M 106 32 Q 78 40 54 50 C 46 53 43 60 41 70 L 35 156 L 56 158 L 66 88 L 70 218 Q 100 226 128 214 L 130 202 L 132 214 Q 160 226 190 218 L 194 88 L 204 158 L 225 156 L 219 70 C 217 60 214 53 206 50 Q 182 40 154 32'
                  }
                  stroke="#F4F2ED"
                  strokeWidth="1.35"
                />

                {/* Collar & Lapel Geometry */}
                {isMandarin ? (
                  <g stroke="#C6A482" strokeWidth="1.35">
                    {/* Structured Mandarin Bandhgala collar */}
                    <path d="M 106 32 Q 130 24 154 32 L 152 46 Q 130 39 108 46 Z" />
                    <line x1="130" y1="44" x2="130" y2="202" stroke="#F4F2ED" strokeWidth="1.1" />
                    {[68, 96, 124, 152, 180].map((cy) => (
                      <circle key={cy} cx="130" cy={cy} r="2.2" fill="#1A2431" stroke="#C6A482" />
                    ))}
                  </g>
                ) : isPeak ? (
                  <g stroke="#C6A482" strokeWidth="1.3">
                    {/* Evening Peak Lapel */}
                    <path d="M 106 32 L 88 54 L 102 60 L 82 72 L 130 132" />
                    <path d="M 154 32 L 172 54 L 158 60 L 178 72 L 130 132" />
                    <circle cx="130" cy="136" r="2.6" fill="#1A2431" stroke="#C6A482" />
                  </g>
                ) : (
                  <g stroke="#C6A482" strokeWidth="1.3">
                    {/* Hand-Rolled Notch Lapel */}
                    <path d="M 106 32 L 92 58 L 104 62 L 94 74 L 130 134" />
                    <path d="M 154 32 L 168 58 L 156 62 L 166 74 L 130 134" />
                    <circle cx="130" cy="136" r="2.5" fill="#1A2431" stroke="#C6A482" />
                    <circle cx="130" cy="166" r="2.5" fill="#1A2431" stroke="#C6A482" />
                  </g>
                )}

                {/* Welted chest pocket + hip flaps */}
                <line x1="148" y1="88" x2="174" y2="84" stroke="rgba(244,242,237,0.75)" strokeWidth="1.1" />
                <rect x="78" y="156" width="32" height="6" rx="1" stroke="rgba(244,242,237,0.55)" strokeWidth="0.9" />
                <rect x="150" y="156" width="32" height="6" rx="1" stroke="rgba(244,242,237,0.55)" strokeWidth="0.9" />

                {/* Trouser waist pleat indicator in corner inset */}
                {cut.trouser === 'reverse-pleat' && (
                  <g stroke="rgba(198,164,130,0.75)" strokeWidth="0.9">
                    <line x1="95" y1="226" x2="98" y2="238" />
                    <line x1="165" y1="226" x2="162" y2="238" />
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Pattern drafting specification notes */}
        <div className="sm:col-span-5 space-y-3 text-xs text-[#B8C1CE]">
          <div>
            <p className="text-[#C6A482]">Shoulder architecture</p>
            <p className="mt-0.5 text-[#F4F2ED]">
              {isShirting
                ? 'High-armhole split yoke'
                : isRopeShoulder
                  ? 'Soft Ballard rope wadding'
                  : 'Unpadded Natural Spalla'}
            </p>
          </div>
          <div>
            <p className="text-[#C6A482]">Collar &amp; lapel line</p>
            <p className="mt-0.5 text-[#F4F2ED]">
              {isShirting
                ? 'Unfused floating cotton interlining'
                : isMandarin
                  ? 'Floating Mandarin collar canvas'
                  : isPeak
                    ? '9.5 cm hand-padded peak lapel'
                    : '8.5 cm 3-roll-2 notch lapel'}
            </p>
          </div>
          <div>
            <p className="text-[#C6A482]">Internal breathability</p>
            <p className="mt-0.5 text-[#F4F2ED]">
              {isShirting
                ? 'Single-layer 22 SPI French seams'
                : cut.lining === 'quarter-skeleton'
                  ? 'Quarter-lined skeleton cutaway'
                  : cut.lining === 'half-bemberg'
                    ? 'Half-lined Bemberg buggy back'
                    : 'Full Japanese cupro salon lining'}
            </p>
          </div>
          {!isShirting && (
            <div>
              <p className="text-[#C6A482]">Trouser waist</p>
              <p className="mt-0.5 text-[#F4F2ED]">
                {cut.trouser === 'reverse-pleat'
                  ? 'Single reverse pleat · side adjusters'
                  : 'Flat front · extended horn tab'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
