"use client";

import { Reward } from "@/lib/types";

export const REWARDS: Reward[] = [
  { id: "chili-oil", name: "Dimsum/Pangsit Chili Oil", cost: 100 },
  { id: "goreng-keju", name: "Dimsum Goreng Keju", cost: 120 },
  { id: "mentai", name: "Dimsum Mentai", cost: 180 },
];

type RewardsSectionProps = {
  points: number;
  onClaim: (reward: Reward) => void;
};

export default function RewardsSection({
  points,
  onClaim,
}: RewardsSectionProps) {
  return (
    <div className="rounded-2xl border border-bamboo/40 bg-white/70 p-6 shadow-ticket">
      <h2 className="font-display text-lg font-semibold text-ink">
        Klaim Hadiah
      </h2>
      <p className="mt-1 text-sm text-ink-soft">
        Tombol aktif otomatis begitu poin pelanggan mencukupi.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {REWARDS.map((reward) => {
          const eligible = points >= reward.cost;
          return (
            <button
              key={reward.id}
              type="button"
              disabled={!eligible}
              onClick={() => onClaim(reward)}
              className={`group flex flex-col items-start rounded-xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-paper ${
                eligible
                  ? "border-gold/50 bg-paper hover:border-gold hover:bg-gold-light/10 focus:ring-gold/40 active:scale-[0.98]"
                  : "cursor-not-allowed border-bamboo/30 bg-paper-dark/40 opacity-60"
              }`}
            >
              <span className="font-display text-base font-semibold text-ink">
                {reward.name}
              </span>
              <span
                className={`mt-2 font-mono text-sm font-bold ${
                  eligible ? "text-gold" : "text-ink-soft"
                }`}
              >
                {reward.cost} poin
              </span>
              {!eligible && (
                <span className="mt-1 text-xs text-ink-soft">
                  Kurang {reward.cost - points} poin lagi
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
