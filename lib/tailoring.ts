export type RoomId = 'threshold' | 'craft' | 'commissions' | 'circle' | 'book';

export interface RoomMeta {
  id: RoomId;
  label: string;
  title: string;
  isDarkRoom: boolean;
}

export const HOUSE_ROOMS: RoomMeta[] = [
  { id: 'threshold', label: 'The House', title: 'Mistry & Sons — Mumbai Bespoke Tailoring', isDarkRoom: false },
  { id: 'craft', label: 'Craft', title: 'The Craft — Mistry & Sons', isDarkRoom: false },
  { id: 'commissions', label: 'Commissions', title: 'Commissions & Pricing — Mistry & Sons', isDarkRoom: false },
  { id: 'circle', label: 'The Circle', title: 'The Patron Circle — Mistry & Sons', isDarkRoom: true },
  { id: 'book', label: 'Book a Sitting', title: 'Book a Sitting & House Charter — Mistry & Sons', isDarkRoom: false },
];

export type CommissionCategory = 'mtm' | 'bespoke' | 'indian' | 'shirting';

export interface CommissionTier {
  id: string;
  category: CommissionCategory;
  name: string;
  subtitle: string;
  makingChargeINR: number;
  typicalClothRangeINR: [number, number];
  typicalMeters: number;
  leadWeeksStandard: [number, number];
  leadWeeksWedding: [number, number];
  fittingsCount: number;
  construction: string;
  summary: string;
  fittingStages: string[];
}

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    id: 'entry-mtm',
    category: 'mtm',
    name: 'Entry Made-to-Measure Suit',
    subtitle: 'Half canvas · House block adapted to posture',
    makingChargeINR: 24000,
    typicalClothRangeINR: [14000, 26000],
    typicalMeters: 3.25,
    leadWeeksStandard: [4, 5],
    leadWeeksWedding: [7, 8],
    fittingsCount: 2,
    construction: 'Half floating horsehair canvas across chest and lapel',
    summary:
      'Built from our house coastal-drape pattern and adjusted across 22 posture measurements. Honest daily tailoring for boardrooms and Mumbai travel.',
    fittingStages: [
      'Initial sitting: cloth inspection, posture reading, and 22-point measurement',
      'Forward fitting (Week 3): sleeve pitch, collar hug, and trouser break',
      'Final hand-press and collection (Week 4–5)',
    ],
  },
  {
    id: 'mid-mtm',
    category: 'mtm',
    name: 'Full-Canvas Made-to-Measure Suit',
    subtitle: 'Full floating canvas · Hand-padded lapel roll',
    makingChargeINR: 36000,
    typicalClothRangeINR: [22000, 48000],
    typicalMeters: 3.25,
    leadWeeksStandard: [5, 6],
    leadWeeksWedding: [8, 10],
    fittingsCount: 2,
    construction: 'Unfused full floating Hymo horsehair canvas, Bemberg half-lining',
    summary:
      'Zero glue between cloth and chest canvas so air circulates through tropical wool. Moulds gradually to your shoulder line over years of wear.',
    fittingStages: [
      'Initial sitting: cloth selection, lapel geometry, and canvas weight choice',
      'Basted check (Week 3): lapel roll, shoulder extension, and balance check',
      'Final press and handover (Week 5–6)',
    ],
  },
  {
    id: 'full-bespoke',
    category: 'bespoke',
    name: 'Full Bespoke Two-Piece Suit',
    subtitle: 'Individual paper pattern · Hand-cut and hand-basted',
    makingChargeINR: 62000,
    typicalClothRangeINR: [28000, 85000],
    typicalMeters: 3.5,
    leadWeeksStandard: [8, 9],
    leadWeeksWedding: [10, 12],
    fittingsCount: 3,
    construction: '100% hand-padded full horsehair canvas, hand-sewn Milanese buttonholes',
    summary:
      'Drafted from blank brown craft paper by our head cutter in Ballard Estate. Your pattern is archived in our library and refined across future commissions.',
    fittingStages: [
      'Initial sitting: individual paper pattern drafting and balance study',
      'First basted fitting (Week 3): skeleton jacket held by cream silk tacking stitches',
      'Second forward fitting (Week 6): pockets set, sleeves pitched, trousers balanced',
      'Final fitting and hand-ironing (Week 8–9; 10–12 weeks in peak wedding season)',
    ],
  },
  {
    id: 'indian-bandhgala',
    category: 'indian',
    name: 'Bespoke Bandhgala & Breeches',
    subtitle: 'Structured mandarin collar · Tropical wool or tussar silk',
    makingChargeINR: 42000,
    typicalClothRangeINR: [18000, 52000],
    typicalMeters: 3.0,
    leadWeeksStandard: [6, 8],
    leadWeeksWedding: [10, 12],
    fittingsCount: 3,
    construction: 'Hand-shaped floating collar canvas that holds crisp height in humidity',
    summary:
      'Cut with a clean, quiet silhouette free of heavy synthetic buckram. Sits close at the nape without choking during six-hour Mumbai wedding receptions.',
    fittingStages: [
      'Initial sitting: collar height calibration and handwoven cloth selection',
      'Basted collar & shoulder fitting (Week 3)',
      'Forward fitting with horn or hand-wrapped buttons (Week 6)',
      'Final press and garment bag delivery (Week 8; 10–12 weeks in muhurat months)',
    ],
  },
  {
    id: 'indian-sherwani',
    category: 'indian',
    name: 'Ceremonial Bespoke Sherwani',
    subtitle: 'Individual pattern · Unfused linen-canvas chest drape',
    makingChargeINR: 54000,
    typicalClothRangeINR: [24000, 75000],
    typicalMeters: 3.75,
    leadWeeksStandard: [8, 10],
    leadWeeksWedding: [10, 12],
    fittingsCount: 3,
    construction: 'Breathable linen-horsehair upper canvas with pure cotton-silk inner facing',
    summary:
      'Engineered to drape like an overcoat rather than a stiff costume. Recommended 10–12 weeks ahead of November–February or April–May wedding dates.',
    fittingStages: [
      'Initial sitting: silhouette proportions, churidar/trouser pairing, and cloth weight',
      'Skeleton basted fitting (Week 4)',
      'Forward fitting with final length and cuff calibration (Week 7)',
      'Final fitting and steam press (Week 10–12)',
    ],
  },
  {
    id: 'bespoke-shirt',
    category: 'shirting',
    name: 'Single-Needle Tailored Shirt',
    subtitle: '22 stitches per inch · Unfused floating collar interlining',
    makingChargeINR: 1850,
    typicalClothRangeINR: [600, 4800],
    typicalMeters: 1.75,
    leadWeeksStandard: [2, 3],
    leadWeeksWedding: [3, 4],
    fittingsCount: 1,
    construction: 'Mother-of-pearl buttons, single-needle side seams, gusseted hem',
    summary:
      'Clear GST visibility: shirts priced up to ₹2,500 attract 5% GST; shirts above ₹2,500 attract 12% GST. Cut with high armholes for effortless reach.',
    fittingStages: [
      'Initial sitting: collar slope, cuff watch allowance, and yoke pitch',
      'Trial shirt wash-test adjustment (for first-time shirting clients)',
      'Final pressing and delivery (Week 2–3)',
    ],
  },
];

export type StudioLightMode = 'daylight' | 'monsoon' | 'chandelier';

export interface StudioLightPreset {
  id: StudioLightMode;
  label: string;
  shortLabel: string;
  kelvin: string;
  description: string;
}

export const STUDIO_LIGHT_PRESETS: StudioLightPreset[] = [
  {
    id: 'daylight',
    label: 'North Daylight · 11:00 AM',
    shortLabel: 'Daylight',
    kelvin: '5600K',
    description: 'Diffused Ballard Estate north window light used to judge true navy and charcoal undertones.',
  },
  {
    id: 'monsoon',
    label: 'Monsoon Overcast · 4:00 PM',
    shortLabel: 'Monsoon',
    kelvin: '6500K',
    description: 'Cool coastal cloud light that exposes weave porosity, slub texture, and matte surface recovery.',
  },
  {
    id: 'chandelier',
    label: 'Evening Salon · 8:00 PM',
    shortLabel: 'Evening',
    kelvin: '2700K',
    description: 'Warm tungsten and brass lamp light showing how evening wool and silk absorb flash and warm chandeliers.',
  },
];

export interface FabricTactileProfile {
  breathability: number; // 1-100
  creaseRecovery: number; // 1-100
  drapeFluidity: number; // 1-100
  handFeel: string;
  threadCountLabel: string;
  lightNotes: Record<StudioLightMode, string>;
}

export interface FabricSwatch {
  id: string;
  name: string;
  millAndOrigin: string;
  composition: string;
  gsm: number;
  ply: string;
  weaveClass: string;
  mumbaiClimateRating: 'Ideal Year-Round' | 'Monsoon & Summer' | 'Evening & AC Salons' | 'Ceremonial Breathable';
  humidityNote: string;
  pricePerMeterINR: number;
  iwtoLabelNote: string;
  idealFor: CommissionCategory[];
  tactileProfile: FabricTactileProfile;
}

export const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'high-twist-tropical',
    name: 'Charcoal High-Twist Tropical',
    millAndOrigin: 'Huddersfield, England · IWTO Certified',
    composition: '100% Virgin Merino Wool (Open Plain Weave)',
    gsm: 260,
    ply: '2-Ply High-Twist',
    weaveClass: 'weave-high-twist',
    mumbaiClimateRating: 'Ideal Year-Round',
    humidityNote:
      'Tightly twisted yarns spring back from monsoon dampness and let coastal air pass straight through the open weave—far more durable than fragile Super 180s.',
    pricePerMeterINR: 7800,
    iwtoLabelNote: 'Super 110s micron count verified; zero polyester or silk-sheen filler.',
    idealFor: ['mtm', 'bespoke', 'indian'],
    tactileProfile: {
      breathability: 92,
      creaseRecovery: 96,
      drapeFluidity: 84,
      handFeel: 'Dry, crisp, springy recovery',
      threadCountLabel: 'Super 110s · High-twist open plain weave',
      lightNotes: {
        daylight: 'Reveals cool graphite depth with pinpoint open-weave porosity visible across the grain.',
        monsoon: 'Holds a composed matte architectural surface with zero damp sheen or limpness.',
        chandelier: 'Warms subtly into deep slate charcoal—quietly formal from boardroom to dinner.',
      },
    },
  },
  {
    id: 'fresco-crispaire',
    name: 'Slate Open-Weave Fresco',
    millAndOrigin: 'Yorkshire, England · IWTO Certified',
    composition: '100% Virgin Wool (3-Ply Crisp Weave)',
    gsm: 295,
    ply: '3-Ply High-Twist',
    weaveClass: 'weave-fresco',
    mumbaiClimateRating: 'Monsoon & Summer',
    humidityNote:
      'Dry, crisp hand-feel that stands slightly off the skin. Resists creasing during long flights from Mumbai to London or Singapore.',
    pricePerMeterINR: 9600,
    iwtoLabelNote: 'Pure virgin wool; declared yarn twist and GSM stamped on selvedge.',
    idealFor: ['mtm', 'bespoke'],
    tactileProfile: {
      breathability: 95,
      creaseRecovery: 98,
      drapeFluidity: 80,
      handFeel: 'Architectural, grainy, armour-like crease resistance',
      threadCountLabel: '3-Ply twisted worsted · Air-permeable grid',
      lightNotes: {
        daylight: 'Crisp slate-blue undertones with visible airy micro-channels between warp and weft.',
        monsoon: 'Virtually impervious to humidity sag; sheds travel creases within 20 minutes on a cedar hanger.',
        chandelier: 'Reads cleanly structured with subdued shadow texture across lapel rolls.',
      },
    },
  },
  {
    id: 'wool-linen-hopsack',
    name: 'Warm Stone Wool-Linen Hopsack',
    millAndOrigin: 'Biella, Italy · IWTO Certified',
    composition: '65% Virgin Wool · 35% Irish Linen',
    gsm: 250,
    ply: '2-Ply Basketweave',
    weaveClass: 'weave-hopsack',
    mumbaiClimateRating: 'Monsoon & Summer',
    humidityNote:
      'Combines linen coolness with wool recovery so jackets stay composed in 80% sea-breeze humidity without collapsing into deep wrinkles.',
    pricePerMeterINR: 8900,
    iwtoLabelNote: 'Exact 65/35 fiber ratio certified on mill invoice shown at sitting.',
    idealFor: ['mtm', 'bespoke'],
    tactileProfile: {
      breathability: 94,
      creaseRecovery: 78,
      drapeFluidity: 88,
      handFeel: 'Lofty basketweave, cool against cotton shirting',
      threadCountLabel: 'Open basketweave · 65% Merino / 35% Flax',
      lightNotes: {
        daylight: 'Highlights subtle warm limestone melange and organic basketweave relief.',
        monsoon: 'Soft natural depth that pairs effortlessly with ivory poplin or unbleached silk.',
        chandelier: 'Takes on a rich antique taupe warmth suited to coastal clubs and daytime lawns.',
      },
    },
  },
  {
    id: 'midnight-barathea',
    name: 'Midnight Barathea Evening Wool',
    millAndOrigin: 'West Yorkshire, England · IWTO Certified',
    composition: '92% Virgin Wool · 8% Mulberry Silk',
    gsm: 310,
    ply: '2-Ply Broken Twill',
    weaveClass: 'weave-barathea',
    mumbaiClimateRating: 'Evening & AC Salons',
    humidityNote:
      'Pebbled matte lustre that absorbs flash photography and reads deeper than black under warm chandeliers. Ideal for black-tie and evening bandhgalas.',
    pricePerMeterINR: 13200,
    iwtoLabelNote: 'Pure wool-silk barathea; natural horn or silk-braid buttons matched.',
    idealFor: ['bespoke', 'indian'],
    tactileProfile: {
      breathability: 74,
      creaseRecovery: 90,
      drapeFluidity: 96,
      handFeel: 'Dense, liquid drape with fine pebbled grain',
      threadCountLabel: 'Broken-twill barathea · 8% Mulberry silk lustre',
      lightNotes: {
        daylight: 'Shows an unmistakable ink-indigo depth distinct from flat jet black.',
        monsoon: 'Pebbled broken twill holds an uninterrupted, velvety matte line.',
        chandelier: 'Reads deeper and richer than black under warm brass lamps and reception flash.',
      },
    },
  },
  {
    id: 'bhagalpur-tussar',
    name: 'Unbleached Bhagalpur Raw Tussar',
    millAndOrigin: 'Bhagalpur, Bihar · Handloom Guild',
    composition: '100% Handspun Wild Tussar Silk',
    gsm: 215,
    ply: 'Hand-Loomed Slub',
    weaveClass: 'weave-tussar',
    mumbaiClimateRating: 'Ceremonial Breathable',
    humidityNote:
      'Naturally porous handloom weave with quiet organic slub texture—breathes effortlessly during daytime ceremonies and outdoor lawns.',
    pricePerMeterINR: 6400,
    iwtoLabelNote: 'Handloom Mark verified; weaver cluster credited on garment docket.',
    idealFor: ['indian'],
    tactileProfile: {
      breathability: 90,
      creaseRecovery: 72,
      drapeFluidity: 85,
      handFeel: 'Crisp organic slub, cool dry parchment finish',
      threadCountLabel: 'Handspun wild tussar · Pit-loom plain weave',
      lightNotes: {
        daylight: 'Unbleached ivory-sand tone catches delicate hand-spun horizontal slubs.',
        monsoon: 'Quiet chalk-parchment warmth that never turns glossy or synthetic.',
        chandelier: 'Glows with subdued antique honey depth beside burnished buffalo horn buttons.',
      },
    },
  },
  {
    id: 'giza-poplin-shirting',
    name: 'Chalk White Giza 87 Cotton',
    millAndOrigin: 'Albini Mill, Bergamo · Extra-Long Staple',
    composition: '100% Egyptian Cotton Poplin',
    gsm: 118,
    ply: '2-Ply 100/2',
    weaveClass: 'weave-poplin',
    mumbaiClimateRating: 'Ideal Year-Round',
    humidityNote:
      'Crisp single-layer breathability that softens over 50 washes without going translucent.',
    pricePerMeterINR: 1450,
    iwtoLabelNote: 'Pre-shrunk mill finish; zero wrinkle-free formaldehyde resin coating.',
    idealFor: ['shirting'],
    tactileProfile: {
      breathability: 96,
      creaseRecovery: 80,
      drapeFluidity: 92,
      handFeel: 'Silky, tightly spun cool poplin with clean opacity',
      threadCountLabel: '100/2 Extra-long staple · Single-needle shirting',
      lightNotes: {
        daylight: 'Clean chalk-white clarity with zero optical brightener blue cast.',
        monsoon: 'Stays crisp around unbonded collars without clinging to skin.',
        chandelier: 'Soft understated sheen beneath dark barathea or charcoal lapels.',
      },
    },
  },
  {
    id: 'house-cotton-poplin',
    name: 'Coimbatore Two-Ply Mill Poplin',
    millAndOrigin: 'Coimbatore, Tamil Nadu · Direct Mill Bolt',
    composition: '100% Combed Indian Cotton',
    gsm: 124,
    ply: '2-Ply 80/2',
    weaveClass: 'weave-poplin',
    mumbaiClimateRating: 'Ideal Year-Round',
    humidityNote:
      'Honest everyday Mumbai shirting that stays under the ₹2,500 GST threshold (5% GST) when tailored as a single-needle house shirt.',
    pricePerMeterINR: 340,
    iwtoLabelNote: 'Direct mill bolt priced at wholesale meterage + transparent making.',
    idealFor: ['shirting'],
    tactileProfile: {
      breathability: 94,
      creaseRecovery: 76,
      drapeFluidity: 84,
      handFeel: 'Honest, crisp everyday weave that breaks in softly',
      threadCountLabel: '80/2 Combed cotton · 22 stitches per inch',
      lightNotes: {
        daylight: 'Fresh natural cotton white with durable everyday opacity.',
        monsoon: 'Quick-drying 80/2 yarn suited to frequent Mumbai laundering.',
        chandelier: 'Clean matte collar framing under unstructured work jackets.',
      },
    },
  },
];

export interface JacketAnatomyLayer {
  id: 'outer' | 'canvas' | 'lining';
  indexLabel: string;
  title: string;
  material: string;
  weightSpec: string;
  mumbaiBenefit: string;
  craftNote: string;
}

export const JACKET_ANATOMY_LAYERS: JacketAnatomyLayer[] = [
  {
    id: 'outer',
    indexLabel: 'Layer 01',
    title: 'Outer High-Twist Worsted Cloth',
    material: '260 GSM 2-Ply Open-Weave Merino Wool',
    weightSpec: 'Open porosity · High spring recovery',
    mumbaiBenefit:
      'Instead of fragile Super 180s wool that clings and shines in Mumbai humidity, high-twist yarns create microscopic air channels that release heat while hanging crisp.',
    craftNote:
      'Cut with generous 2.5 cm internal inlays at the side seams and back centre so the jacket can be let out or reshaped ten years later.',
  },
  {
    id: 'canvas',
    indexLabel: 'Layer 02',
    title: 'Floating Horsehair Hymo Canvas',
    material: 'Unbleached Wool, Camel & Horsehair Interlining',
    weightSpec: 'Zero fusible glue · ~1,400 hand pad-stitches',
    mumbaiBenefit:
      'Fused jackets bond a sheet of plastic adhesive behind the wool, trapping body heat and bubbling after humid dry-cleaning. A floating horsehair canvas breathes freely and moulds to your chest.',
    craftNote:
      'Hand pad-stitched across the lapel roll so the collar folds in a soft, three-dimensional curve rather than a flat ironed crease.',
  },
  {
    id: 'lining',
    indexLabel: 'Layer 03',
    title: 'Half-Lined Bemberg Cupro',
    material: 'Regenerated Cotton-Linter Cupro (Japan)',
    weightSpec: 'Buggy-lined back · Exposed French seams',
    mumbaiBenefit:
      'Unlike polyester lining that traps perspiration in coastal heat, Bemberg cupro wicks moisture rapidly and glides effortlessly over cotton shirting.',
    craftNote:
      'In Mumbai climates we recommend a half or buggy-back lining so the open-weave worsted back breathes directly against your shirt.',
  },
];

export interface CanvasComparisonItem {
  id: 'full-canvas' | 'half-canvas' | 'fused';
  title: string;
  verdict: string;
  breathability: string;
  longevity: string;
  availability: string;
  explanation: string;
  honestCaveat: string;
}

export const CANVAS_COMPARISON: CanvasComparisonItem[] = [
  {
    id: 'full-canvas',
    title: 'Full Floating Canvas',
    verdict: 'Recommended for Mumbai humidity & decade-long wear',
    breathability: 'High — zero adhesive barrier across chest or hem',
    longevity: '10–15+ years; improves in drape as canvas warms to your frame',
    availability: 'Full-Canvas MTM, Full Bespoke, Bespoke Bandhgala & Sherwani',
    explanation:
      'A continuous layer of woven wool, linen, and horsehair runs from shoulder to hem, suspended freely between the outer wool and Bemberg lining by hand basting and pad-stitching.',
    honestCaveat:
      'Requires 12–16 additional hours of skilled hand-work and a basted fitting—making it heavier on tailoring labour than half-canvas.',
  },
  {
    id: 'half-canvas',
    title: 'Half Canvas',
    verdict: 'Sensible balance for Entry Made-to-Measure daily suits',
    breathability: 'Good across chest and lapels; light fusible stabilizer at lower quarters',
    longevity: '6–8 years with periodic steaming rather than harsh pressing',
    availability: 'Entry Made-to-Measure Suits & Travel Jackets',
    explanation:
      'Uses a floating horsehair canvas across the upper chest and lapels where natural roll matters most, transitioning cleanly to a lightweight breathable interlining below the waist button.',
    honestCaveat:
      'Lower front panels will not mould quite as softly as a full-canvas jacket, though it remains dramatically superior to fully fused ready-to-wear.',
  },
  {
    id: 'fused',
    title: 'Fully Fused Interlining (What We Decline to Make)',
    verdict: 'Not offered at Mistry & Sons',
    breathability: 'Low — heat-bonded glue sheet traps moisture against the body',
    longevity: '2–3 years; prone to bubbling ("delamination") in monsoon dampness',
    availability: 'Explained here solely so clients know what to inspect elsewhere',
    explanation:
      'Mass-market suits iron a synthetic glue interlining directly onto the back of the outer cloth. It speeds factory assembly to under two hours, but turns even fine Italian wool into an impermeable shell.',
    honestCaveat:
      'To test any jacket in your wardrobe, gently pinch the cloth below the bottom buttonhole between thumb and forefinger: if you feel only two layers, it is fused; if a third springy layer slips between them, it is full-canvas.',
  },
];

export interface EstimateInput {
  tierId: string;
  swatchId: string | 'client-own-cloth';
}

export interface CommissionEstimate {
  tierName: string;
  clothLabel: string;
  makingChargeINR: number;
  clothCostINR: number;
  subtotalINR: number;
  gstRatePercent: 5 | 12 | 18;
  gstAmountINR: number;
  totalINR: number;
  gstExplanation: string;
  isClientOwnCloth: boolean;
}

/**
 * Pure transparent pricing calculation following Mistry & Sons Making Charge + Cloth philosophy
 * and Indian GST thresholds (5% on finished garments <= ₹2,500; 12% above ₹2,500; 5% on pure CMT tailoring job work).
 */
export function calculateCommissionEstimate(input: EstimateInput): CommissionEstimate {
  const tier = COMMISSION_TIERS.find((t) => t.id === input.tierId) ?? COMMISSION_TIERS[0];
  const isClientOwnCloth = input.swatchId === 'client-own-cloth';

  if (isClientOwnCloth) {
    const makingChargeINR = tier.makingChargeINR;
    const subtotalINR = makingChargeINR;
    const gstRatePercent: 5 | 12 | 18 = 5;
    const gstAmountINR = Math.round(subtotalINR * (gstRatePercent / 100));
    return {
      tierName: tier.name,
      clothLabel: 'Client-supplied cloth (CMT)',
      makingChargeINR,
      clothCostINR: 0,
      subtotalINR,
      gstRatePercent,
      gstAmountINR,
      totalINR: subtotalINR + gstAmountINR,
      gstExplanation:
        'Cut-Make-Trim (tailoring service on client-supplied cloth) attracts 5% GST on the making invoice.',
      isClientOwnCloth: true,
    };
  }

  const swatch = FABRIC_SWATCHES.find((s) => s.id === input.swatchId) ?? FABRIC_SWATCHES[0];
  const makingChargeINR = tier.makingChargeINR;
  const clothCostINR = Math.round(swatch.pricePerMeterINR * tier.typicalMeters);
  const subtotalINR = makingChargeINR + clothCostINR;

  // Transparent Indian GST rule: garments priced <= ₹2,500 attract 5% GST; above ₹2,500 attract 12% GST.
  const gstRatePercent: 5 | 12 = subtotalINR <= 2500 ? 5 : 12;
  const gstAmountINR = Math.round(subtotalINR * (gstRatePercent / 100));

  const gstExplanation =
    subtotalINR <= 2500
      ? 'Finished garment value is at or below ₹2,500 — billed at 5% GST under Indian apparel slabs.'
      : 'Finished garment value exceeds ₹2,500 — billed at 12% GST (making and cloth shown separately on your invoice).';

  return {
    tierName: tier.name,
    clothLabel: `${swatch.name} (${tier.typicalMeters} m × ${formatINR(swatch.pricePerMeterINR)}/m)`,
    makingChargeINR,
    clothCostINR,
    subtotalINR,
    gstRatePercent,
    gstAmountINR,
    totalINR: subtotalINR + gstAmountINR,
    gstExplanation,
    isClientOwnCloth: false,
  };
}

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export type MonthName = (typeof MONTHS)[number];

const MUHURAT_PEAK_MONTHS: ReadonlySet<MonthName> = new Set([
  'November',
  'December',
  'January',
  'February',
  'April',
  'May',
]);

export interface LeadTimeGuidance {
  isWeddingPeak: boolean;
  recommendedWeeksMin: number;
  recommendedWeeksMax: number;
  seasonNote: string;
  fittingStages: string[];
}

export function getWeddingLeadTimeGuidance(
  tierId: string,
  targetMonth: MonthName
): LeadTimeGuidance {
  const tier = COMMISSION_TIERS.find((t) => t.id === tierId) ?? COMMISSION_TIERS[2];
  const isWeddingPeak = MUHURAT_PEAK_MONTHS.has(targetMonth);
  const [minW, maxW] = isWeddingPeak ? tier.leadWeeksWedding : tier.leadWeeksStandard;

  const seasonNote = isWeddingPeak
    ? `${targetMonth} falls inside Mumbai's wedding and muhurat calendar. We advise opening your commission ${minW}–${maxW} weeks beforehand so every basted fitting remains unhurried.`
    : `${targetMonth} sits outside peak wedding demand. Standard studio turnaround is ${minW}–${maxW} weeks across ${tier.fittingsCount} unhurried ${tier.fittingsCount === 1 ? 'fitting' : 'fittings'}.`;

  return {
    isWeddingPeak,
    recommendedWeeksMin: minW,
    recommendedWeeksMax: maxW,
    seasonNote,
    fittingStages: tier.fittingStages,
  };
}

export type SittingType = 'studio-mtm' | 'private-bespoke';

export interface SittingRequestInput {
  sittingType: SittingType;
  fullName: string;
  email: string;
  phone: string;
  commissionInterest: string;
  preferredDate: string;
  timeWindow: string;
  residenceArea?: string;
  notes?: string;
  optInDispatches: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSittingRequest(input: SittingRequestInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name so we can reserve the fitting room under it.';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address for your sitting confirmation.';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please provide a 10-digit phone number for fitting-day coordination.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }

  if (!input.timeWindow.trim()) {
    errors.timeWindow = 'Please choose a preferred sitting window.';
  }

  if (
    input.sittingType === 'private-bespoke' &&
    input.timeWindow.toLowerCase().includes('residence') &&
    (!input.residenceArea || input.residenceArea.trim().length < 3)
  ) {
    errors.residenceArea = 'Please indicate your Mumbai neighbourhood (e.g. Cuffe Parade, Malabar Hill, Bandra West).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface PatronNominationInput {
  fullName: string;
  email: string;
  city: string;
  tierInterest: 'founding-patron' | 'outstation-patron';
  nominatedBy?: string;
  wardrobeNote: string;
  optInDispatches: boolean;
}

export function validatePatronNomination(input: PatronNominationInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address for a private reply.';
  }

  if (!input.city.trim() || input.city.trim().length < 2) {
    errors.city = 'Please share your primary city (e.g. Mumbai, Delhi, Singapore, London).';
  }

  if (!input.wardrobeNote.trim() || input.wardrobeNote.trim().length < 10) {
    errors.wardrobeNote = 'Please share a brief note on the wardrobe or occasions you have in mind.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

/* ============================================================================
 * House Cut Specifications & Cutting Slip Docket
 * ========================================================================== */

export type ShoulderStyle = 'natural-spalla' | 'ballard-rope';
export type LapelStyle = 'rolled-notch' | 'evening-peak' | 'mandarin-bandhgala';
export type LiningStyle = 'half-bemberg' | 'quarter-skeleton' | 'full-cupro';
export type TrouserStyle = 'reverse-pleat' | 'flat-front';

export interface HouseCutSelection {
  shoulder: ShoulderStyle;
  lapel: LapelStyle;
  lining: LiningStyle;
  trouser: TrouserStyle;
}

export const DEFAULT_HOUSE_CUT: HouseCutSelection = {
  shoulder: 'natural-spalla',
  lapel: 'rolled-notch',
  lining: 'half-bemberg',
  trouser: 'reverse-pleat',
};

export const HOUSE_CUT_OPTIONS = {
  shoulder: [
    {
      id: 'natural-spalla' as ShoulderStyle,
      label: 'Natural Spalla',
      note: 'Minimal wadding; follows natural collarbone slope for Mumbai ease.',
    },
    {
      id: 'ballard-rope' as ShoulderStyle,
      label: 'Soft Ballard Rope',
      note: 'Subtle sleeve-head lift for crisp boardroom and ceremonial line.',
    },
  ],
  lapel: [
    {
      id: 'rolled-notch' as LapelStyle,
      label: 'Hand-Rolled Notch (8.5 cm)',
      note: 'Pad-stitched 3-roll-2 curve without flat iron creases.',
    },
    {
      id: 'evening-peak' as LapelStyle,
      label: 'Evening Peak (9.5 cm)',
      note: 'Sweeping high gorge cut for formal receptions and black tie.',
    },
    {
      id: 'mandarin-bandhgala' as LapelStyle,
      label: 'Mandarin Bandhgala Collar',
      note: 'Floating unfused collar canvas that stands cleanly at the nape.',
    },
  ],
  lining: [
    {
      id: 'half-bemberg' as LiningStyle,
      label: 'Half-Lined Bemberg (Mumbai)',
      note: 'Buggy-lined upper back so tropical wool breathes across the spine.',
    },
    {
      id: 'quarter-skeleton' as LiningStyle,
      label: 'Quarter Skeleton French Seams',
      note: 'Maximum airflow for May heat; all internal seams bound in silk bias.',
    },
    {
      id: 'full-cupro' as LiningStyle,
      label: 'Full Japanese Cupro',
      note: 'Recommended for evening Barathea and air-conditioned salons.',
    },
  ],
  trouser: [
    {
      id: 'reverse-pleat' as TrouserStyle,
      label: 'Single Reverse Pleat · Side Adjusters',
      note: 'Clean high-rise waist drape without a leather belt interrupting the line.',
    },
    {
      id: 'flat-front' as TrouserStyle,
      label: 'Clean Flat Front · Extended Tab',
      note: 'Straight, uncluttered coastal drape with natural horn waist tab.',
    },
  ],
} as const;

export interface CommissionDocket {
  referenceId: string;
  tierId: string;
  tierName: string;
  swatchId: string;
  clothLabel: string;
  targetMonth: MonthName;
  leadWeeksLabel: string;
  cut: HouseCutSelection;
  cutSummaryLine: string;
  estimate: CommissionEstimate;
}

export function createCommissionDocket(params: {
  tierId: string;
  swatchId: string | 'client-own-cloth';
  targetMonth: MonthName;
  cut: HouseCutSelection;
}): CommissionDocket {
  const estimate = calculateCommissionEstimate({
    tierId: params.tierId,
    swatchId: params.swatchId,
  });
  const guidance = getWeddingLeadTimeGuidance(params.tierId, params.targetMonth);

  const shoulderLabel =
    HOUSE_CUT_OPTIONS.shoulder.find((o) => o.id === params.cut.shoulder)?.label ?? 'Natural Spalla';
  const lapelLabel =
    HOUSE_CUT_OPTIONS.lapel.find((o) => o.id === params.cut.lapel)?.label ?? 'Hand-Rolled Notch';
  const liningLabel =
    HOUSE_CUT_OPTIONS.lining.find((o) => o.id === params.cut.lining)?.label ?? 'Half-Lined Bemberg';
  const trouserLabel =
    HOUSE_CUT_OPTIONS.trouser.find((o) => o.id === params.cut.trouser)?.label ?? 'Single Reverse Pleat';

  const tier = COMMISSION_TIERS.find((t) => t.id === params.tierId) ?? COMMISSION_TIERS[0];
  const cutSummaryLine =
    tier.category === 'shirting'
      ? 'Single-needle 22 SPI · Unfused floating collar · Mother-of-pearl buttons'
      : `${shoulderLabel} · ${lapelLabel} · ${liningLabel} · ${trouserLabel}`;

  // Deterministic archival docket reference (no random jitter across renders)
  const seed =
    params.tierId.length * 37 +
    params.swatchId.length * 19 +
    params.targetMonth.length * 13 +
    estimate.totalINR % 899;
  const referenceId = `DK-${String(100 + (seed % 899))}`;

  return {
    referenceId,
    tierId: tier.id,
    tierName: estimate.tierName,
    swatchId: params.swatchId,
    clothLabel: estimate.clothLabel,
    targetMonth: params.targetMonth,
    leadWeeksLabel: `${guidance.recommendedWeeksMin}–${guidance.recommendedWeeksMax} weeks`,
    cut: params.cut,
    cutSummaryLine,
    estimate,
  };
}

export function formatDocketPlainText(docket: CommissionDocket): string {
  return [
    `MISTRY & SONS · STUDIO CUTTING SLIP (${docket.referenceId})`,
    `Commission: ${docket.tierName}`,
    `Cloth: ${docket.clothLabel}`,
    `House Cut: ${docket.cutSummaryLine}`,
    `Target Month: ${docket.targetMonth} (Est. lead time: ${docket.leadWeeksLabel})`,
    `Making Charge: ${formatINR(docket.estimate.makingChargeINR)}`,
    `Cloth Meterage: ${docket.estimate.isClientOwnCloth ? '₹0 (Client-Own-Cloth)' : formatINR(docket.estimate.clothCostINR)}`,
    `GST (${docket.estimate.gstRatePercent}%): ${formatINR(docket.estimate.gstAmountINR)}`,
    `Estimated Total: ${formatINR(docket.estimate.totalINR)}`,
  ].join('\n');
}

/* ============================================================================
 * Patron Circle — Wardrobe Wallet Credit Ledger Projection
 * ========================================================================== */

export type PatronTierId = 'founding-patron' | 'outstation-patron';

export interface PatronWalletPiece {
  id: string;
  label: string;
  subtitle: string;
  typicalCreditINR: number;
}

export const PATRON_WALLET_TIERS: Record<
  PatronTierId,
  { id: PatronTierId; name: string; annualCreditINR: number; geography: string }
> = {
  'founding-patron': {
    id: 'founding-patron',
    name: 'Founding Patron',
    annualCreditINR: 250000,
    geography: 'Mumbai & MMR · Private evening salon or residence sittings',
  },
  'outstation-patron': {
    id: 'outstation-patron',
    name: 'Outstation Patron',
    annualCreditINR: 180000,
    geography: 'Delhi, Bengaluru, Singapore, London & Dubai · Archived pattern',
  },
};

export const PATRON_WALLET_CATALOG: PatronWalletPiece[] = [
  {
    id: 'bespoke-tropical-suit',
    label: 'Full Bespoke Tropical Suit',
    subtitle: '260 GSM Huddersfield wool · 3 fittings',
    typicalCreditINR: 89300,
  },
  {
    id: 'barathea-bandhgala',
    label: 'Midnight Barathea Bandhgala',
    subtitle: '310 GSM wool-silk · evening breeches',
    typicalCreditINR: 81600,
  },
  {
    id: 'hopsack-jacket',
    label: 'Wool-Linen Hopsack Odd Jacket',
    subtitle: '250 GSM Biella weave · buggy lined',
    typicalCreditINR: 56500,
  },
  {
    id: 'giza-shirt',
    label: 'Single-Needle Giza 87 Shirt',
    subtitle: '22 SPI · mother-of-pearl buttons',
    typicalCreditINR: 4400,
  },
];

export interface PatronWalletProjection {
  tierName: string;
  annualCreditINR: number;
  allocatedINR: number;
  rolloverBalanceINR: number;
  additionalSettlementINR: number;
  totalPieces: number;
  utilizationPercent: number;
}

export function calculatePatronWalletProjection(
  tierId: PatronTierId,
  quantities: Record<string, number>
): PatronWalletProjection {
  const tier = PATRON_WALLET_TIERS[tierId];
  let allocatedINR = 0;
  let totalPieces = 0;

  for (const item of PATRON_WALLET_CATALOG) {
    const rawQty = quantities[item.id] ?? 0;
    const safeQty = Math.max(0, Math.min(12, Math.floor(rawQty)));
    allocatedINR += safeQty * item.typicalCreditINR;
    totalPieces += safeQty;
  }

  const rolloverBalanceINR = Math.max(0, tier.annualCreditINR - allocatedINR);
  const additionalSettlementINR = Math.max(0, allocatedINR - tier.annualCreditINR);
  const utilizationPercent = Math.min(
    100,
    Math.round((allocatedINR / tier.annualCreditINR) * 100)
  );

  return {
    tierName: tier.name,
    annualCreditINR: tier.annualCreditINR,
    allocatedINR,
    rolloverBalanceINR,
    additionalSettlementINR,
    totalPieces,
    utilizationPercent,
  };
}

