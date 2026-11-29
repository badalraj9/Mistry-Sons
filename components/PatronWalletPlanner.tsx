'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import {
  PATRON_WALLET_CATALOG,
  PATRON_WALLET_TIERS,
  calculatePatronWalletProjection,
  formatINR,
  type PatronTierId,
} from '@/lib/tailoring';

const DEFAULT_QUANTITIES: Record<string, number> = {
  'bespoke-tropical-suit': 1,
  'barathea-bandhgala': 1,
  'hopsack-jacket': 0,
  'giza-shirt': 3,
};

export default function PatronWalletPlanner() {
  const [tierId, setTierId] = useState<PatronTierId>('founding-patron');
  const [quantities, setQuantities] = useState<Record<string, number>>(DEFAULT_QUANTITIES);

  const projection = calculatePatronWalletProjection(tierId, quantities);
  const tierMeta = PATRON_WALLET_TIERS[tierId];

  const adjustQty = (pieceId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [pieceId]: Math.max(0, Math.min(8, (prev[pieceId] ?? 0) + delta)),
    }));
  };

  return (
    <div className="island-showroom-dark rounded-xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#F4F2ED]/12 pb-5">
        <div>
          <p className="text-xs text-[#C6A482]">Interactive credit ledger</p>
          <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#F4F2ED]">
            Wardrobe Wallet Allocation Preview
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B8C1CE] max-w-[56ch]">
            Every rupee in your Wardrobe Wallet applies 100% toward cloth bolts and bespoke making—never
            an annual fee. Unused credit rolls forward indefinitely.
          </p>
        </div>

        {/* Tier toggle inside dark recessed well */}
        <div
          role="tablist"
          aria-label="Select Patron Wallet tier"
          className="island-inset-dark inline-flex items-center gap-1 rounded-lg p-1 self-start sm:self-end shrink-0"
        >
          {(['founding-patron', 'outstation-patron'] as PatronTierId[]).map((id) => {
            const active = tierId === id;
            const label = id === 'founding-patron' ? 'Founding (₹2.5L)' : 'Outstation (₹1.8L)';
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTierId(id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'tactile-btn-linen text-[#132238]'
                    : 'text-[#B8C1CE] hover:text-[#F4F2ED]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Piece selectors */}
        <div className="lg:col-span-7 divide-y divide-[#F4F2ED]/10 border-t border-b border-[#F4F2ED]/10">
          {PATRON_WALLET_CATALOG.map((piece) => {
            const qty = quantities[piece.id] ?? 0;
            return (
              <div
                key={piece.id}
                className="py-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="font-serif text-lg text-[#F4F2ED]">{piece.label}</p>
                  <p className="text-xs text-[#B8C1CE] mt-0.5">
                    {piece.subtitle} · Est.{' '}
                    <span className="tabular-nums text-[#F4F2ED]/90">
                      {formatINR(piece.typicalCreditINR)}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`Remove one ${piece.label}`}
                    onClick={() => adjustQty(piece.id, -1)}
                    disabled={qty === 0}
                    className="tactile-nav-active-dark inline-flex h-8 w-8 items-center justify-center rounded-md text-[#F4F2ED] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-6 text-center text-sm font-medium text-[#F4F2ED] tabular-nums"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add one ${piece.label}`}
                    onClick={() => adjustQty(piece.id, 1)}
                    className="tactile-nav-active-dark inline-flex h-8 w-8 items-center justify-center rounded-md text-[#F4F2ED] hover:border-[#C6A482]/50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Itemized Credit Ledger */}
        <div
          aria-live="polite"
          className="lg:col-span-5 island-inset-dark rounded-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs text-[#C6A482]">{tierMeta.name} Credit</p>
            <p className="text-xs text-[#B8C1CE] tabular-nums">
              {projection.totalPieces} {projection.totalPieces === 1 ? 'garment' : 'garments'}
            </p>
          </div>

          <dl className="divide-y divide-[#F4F2ED]/10 text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#B8C1CE]">Opening wallet balance</dt>
              <dd className="font-medium text-[#F4F2ED] tabular-nums">
                {formatINR(projection.annualCreditINR)}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#B8C1CE]">Allocated commissions</dt>
              <dd className="font-medium text-[#F4F2ED] tabular-nums">
                {formatINR(projection.allocatedINR)}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-serif text-lg text-[#F4F2ED]">
                {projection.additionalSettlementINR > 0
                  ? 'Balance settled at handover'
                  : 'Unused rollover credit'}
              </dt>
              <dd className="font-serif text-2xl text-[#C6A482] tabular-nums">
                {projection.additionalSettlementINR > 0
                  ? formatINR(projection.additionalSettlementINR)
                  : formatINR(projection.rolloverBalanceINR)}
              </dd>
            </div>
          </dl>

          {/* Subtle progress hairline */}
          <div className="space-y-1.5 pt-1">
            <div className="h-1 w-full rounded-full bg-[#F4F2ED]/12 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#C6A482] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left"
                style={{ transform: `scaleX(${projection.utilizationPercent / 100})` }}
              />
            </div>
            <p className="text-xs leading-relaxed text-[#B8C1CE]">
              {projection.additionalSettlementINR > 0
                ? 'Commissions beyond your opening wallet are billed at standard transparent Making + Cloth rates.'
                : 'Remaining balance carries into future seasons with zero expiry or is refunded on written request.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
