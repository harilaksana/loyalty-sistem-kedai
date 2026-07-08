"use client";

import { useState } from "react";

const POINTS_PER_PORTION = 20;

type TransactionSectionProps = {
  onAddTransaction: (portions: number) => void;
};

export default function TransactionSection({
  onAddTransaction,
}: TransactionSectionProps) {
  const [portions, setPortions] = useState(1);

  function adjust(delta: number) {
    setPortions((p) => Math.max(1, Math.min(50, p + delta)));
  }

  return (
    <div className="rounded-2xl border border-bamboo/40 bg-white/70 p-6 shadow-ticket">
      <h2 className="font-display text-lg font-semibold text-ink">
        Tambah Transaksi
      </h2>
      <p className="mt-1 text-sm text-ink-soft">
        Setiap 1 porsi dimsum/pangsit = {POINTS_PER_PORTION} poin.
      </p>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex items-center rounded-xl border border-bamboo/50 bg-paper">
          <button
            type="button"
            onClick={() => adjust(-1)}
            aria-label="Kurangi porsi"
            className="px-4 py-2 text-xl font-semibold text-ink-soft transition hover:text-lacquer focus:outline-none"
          >
            −
          </button>
          <span className="w-12 text-center font-mono text-lg font-semibold text-ink">
            {portions}
          </span>
          <button
            type="button"
            onClick={() => adjust(1)}
            aria-label="Tambah porsi"
            className="px-4 py-2 text-xl font-semibold text-ink-soft transition hover:text-lacquer focus:outline-none"
          >
            +
          </button>
        </div>
        <span className="text-sm text-ink-soft">porsi</span>

        <button
          type="button"
          onClick={() => {
            onAddTransaction(portions);
            setPortions(1);
          }}
          className="ml-auto rounded-xl bg-jade px-5 py-3 font-display font-semibold text-white transition hover:bg-jade/90 focus:outline-none focus:ring-2 focus:ring-jade/40 focus:ring-offset-2 focus:ring-offset-paper active:scale-[0.98]"
        >
          + {portions * POINTS_PER_PORTION} poin
        </button>
      </div>
    </div>
  );
}
