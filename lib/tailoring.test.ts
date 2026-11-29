import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HOUSE_CUT,
  FABRIC_SWATCHES,
  calculateCommissionEstimate,
  calculatePatronWalletProjection,
  createCommissionDocket,
  formatDocketPlainText,
  formatINR,
  getWeddingLeadTimeGuidance,
  validatePatronNomination,
  validateSittingRequest,
} from './tailoring';

test('formatINR formats Indian currency grouping cleanly', () => {
  assert.equal(formatINR(85000), '₹85,000');
  assert.equal(formatINR(125500), '₹1,25,500');
  assert.equal(formatINR(2450), '₹2,450');
});

test('calculateCommissionEstimate applies 5% GST at or below ₹2,500 shirt threshold', () => {
  const res = calculateCommissionEstimate({
    tierId: 'bespoke-shirt',
    swatchId: 'house-cotton-poplin',
  });
  // Making 1850 + (1.75m * 340 = 595) = 2445 <= 2500 -> 5% GST
  assert.equal(res.makingChargeINR, 1850);
  assert.equal(res.clothCostINR, 595);
  assert.equal(res.subtotalINR, 2445);
  assert.equal(res.gstRatePercent, 5);
  assert.equal(res.gstAmountINR, 122);
  assert.equal(res.totalINR, 2567);
});

test('calculateCommissionEstimate applies 12% GST above ₹2,500 shirt threshold', () => {
  const res = calculateCommissionEstimate({
    tierId: 'bespoke-shirt',
    swatchId: 'giza-poplin-shirting',
  });
  // Making 1850 + (1.75m * 1450 = 2538) = 4388 > 2500 -> 12% GST
  assert.equal(res.subtotalINR, 4388);
  assert.equal(res.gstRatePercent, 12);
  assert.equal(res.gstAmountINR, Math.round(4388 * 0.12));
});

test('calculateCommissionEstimate handles Client-Own-Cloth (CMT) transparently at 5% GST', () => {
  const res = calculateCommissionEstimate({
    tierId: 'full-bespoke',
    swatchId: 'client-own-cloth',
  });
  assert.equal(res.isClientOwnCloth, true);
  assert.equal(res.clothCostINR, 0);
  assert.equal(res.makingChargeINR, 62000);
  assert.equal(res.gstRatePercent, 5);
  assert.equal(res.totalINR, 65100);
});

test('getWeddingLeadTimeGuidance flags Mumbai peak muhurat months with 10–12 week bespoke guidance', () => {
  const peak = getWeddingLeadTimeGuidance('full-bespoke', 'December');
  assert.equal(peak.isWeddingPeak, true);
  assert.equal(peak.recommendedWeeksMin, 10);
  assert.equal(peak.recommendedWeeksMax, 12);

  const quiet = getWeddingLeadTimeGuidance('full-bespoke', 'August');
  assert.equal(quiet.isWeddingPeak, false);
  assert.equal(quiet.recommendedWeeksMin, 8);
  assert.equal(quiet.recommendedWeeksMax, 9);
});

test('validateSittingRequest rejects empty fields without silently filling defaults', () => {
  const invalid = validateSittingRequest({
    sittingType: 'studio-mtm',
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    commissionInterest: 'Entry Made-to-Measure Suit',
    preferredDate: '',
    timeWindow: '',
    optInDispatches: false,
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.preferredDate);
  assert.ok(invalid.errors.timeWindow);
});

test('validateSittingRequest requires residence area for Private Residence sitting', () => {
  const missingArea = validateSittingRequest({
    sittingType: 'private-bespoke',
    fullName: 'Rohan Mehta',
    email: 'rohan@mehta.in',
    phone: '+91 98201 44512',
    commissionInterest: 'Full Bespoke Two-Piece Suit',
    preferredDate: '2026-12-12',
    timeWindow: 'Home / Residence Visit (Evening)',
    residenceArea: '',
    optInDispatches: false,
  });
  assert.equal(missingArea.valid, false);
  assert.ok(missingArea.errors.residenceArea);

  const validHome = validateSittingRequest({
    sittingType: 'private-bespoke',
    fullName: 'Rohan Mehta',
    email: 'rohan@mehta.in',
    phone: '+91 98201 44512',
    commissionInterest: 'Full Bespoke Two-Piece Suit',
    preferredDate: '2026-12-12',
    timeWindow: 'Home / Residence Visit (Evening)',
    residenceArea: 'Malabar Hill',
    optInDispatches: false,
  });
  assert.equal(validHome.valid, true);
});

test('validatePatronNomination validates discreet nomination fields', () => {
  const bad = validatePatronNomination({
    fullName: '',
    email: 'bad',
    city: '',
    tierInterest: 'founding-patron',
    wardrobeNote: 'short',
    optInDispatches: false,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.city);
  assert.ok(bad.errors.wardrobeNote);

  const good = validatePatronNomination({
    fullName: 'Vikramaditya Rao',
    email: 'vikram@raocapital.in',
    city: 'Mumbai',
    tierInterest: 'founding-patron',
    nominatedBy: 'D. Petit',
    wardrobeNote: 'Two tropical worsted travel suits and a midnight barathea bandhgala for winter.',
    optInDispatches: false,
  });
  assert.equal(good.valid, true);
});

test('every fabric swatch includes complete tactile climate scores and studio lighting notes', () => {
  for (const swatch of FABRIC_SWATCHES) {
    assert.ok(swatch.tactileProfile.breathability >= 50 && swatch.tactileProfile.breathability <= 100);
    assert.ok(swatch.tactileProfile.creaseRecovery >= 50 && swatch.tactileProfile.creaseRecovery <= 100);
    assert.ok(swatch.tactileProfile.drapeFluidity >= 50 && swatch.tactileProfile.drapeFluidity <= 100);
    assert.ok(swatch.tactileProfile.lightNotes.daylight.length > 15);
    assert.ok(swatch.tactileProfile.lightNotes.monsoon.length > 15);
    assert.ok(swatch.tactileProfile.lightNotes.chandelier.length > 15);
  }
});

test('createCommissionDocket produces deterministic cutting slip and plain text summary', () => {
  const docket = createCommissionDocket({
    tierId: 'full-bespoke',
    swatchId: 'midnight-barathea',
    targetMonth: 'December',
    cut: {
      ...DEFAULT_HOUSE_CUT,
      lapel: 'evening-peak',
      lining: 'full-cupro',
    },
  });

  assert.match(docket.referenceId, /^DK-\d{3}$/);
  assert.equal(docket.leadWeeksLabel, '10–12 weeks');
  assert.ok(docket.cutSummaryLine.includes('Evening Peak'));
  assert.ok(docket.cutSummaryLine.includes('Full Japanese Cupro'));

  const text = formatDocketPlainText(docket);
  assert.ok(text.includes(docket.referenceId));
  assert.ok(text.includes('Full Bespoke Two-Piece Suit'));
  assert.ok(text.includes('Midnight Barathea Evening Wool'));
});

test('calculatePatronWalletProjection computes credit rollover accurately for Founding Patron', () => {
  const proj = calculatePatronWalletProjection('founding-patron', {
    'bespoke-tropical-suit': 1,
    'barathea-bandhgala': 1,
    'giza-shirt': 3,
  });
  // 89300 + 81600 + (3 * 4400 = 13200) = 184100; rollover = 250000 - 184100 = 65900
  assert.equal(proj.annualCreditINR, 250000);
  assert.equal(proj.allocatedINR, 184100);
  assert.equal(proj.rolloverBalanceINR, 65900);
  assert.equal(proj.additionalSettlementINR, 0);
  assert.equal(proj.totalPieces, 5);
});

test('calculatePatronWalletProjection handles allocations exceeding annual Outstation Wallet cleanly', () => {
  const proj = calculatePatronWalletProjection('outstation-patron', {
    'bespoke-tropical-suit': 2,
    'hopsack-jacket': 1,
  });
  // 178600 + 56500 = 235100; annual 180000; additional settlement = 55100
  assert.equal(proj.allocatedINR, 235100);
  assert.equal(proj.rolloverBalanceINR, 0);
  assert.equal(proj.additionalSettlementINR, 55100);
  assert.equal(proj.utilizationPercent, 100);
});

