"use client";

import { Customer } from "@/lib/types";
import SealBadge from "./SealBadge";

type CustomerTicketProps = {
  customer: Customer;
  isNew: boolean;
  onUpdateProfile: (field: "name" | "birthDate", value: string) => void;
  onSwitchCustomer: () => void;
};

export default function CustomerTicket({
  customer,
  isNew,
  onUpdateProfile,
  onSwitchCustomer,
}: CustomerTicketProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-bamboo/40 bg-white/70 shadow-ticket">
      <div className="chit-edge h-3 bg-bamboo/30" aria-hidden="true" />
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
        <SealBadge points={customer.points} />

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-mono text-sm tracking-wide text-ink-soft">
              +{customer.phone}
            </p>
            {isNew && (
              <span className="rounded-full bg-jade-light px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-jade">
                Pelanggan baru
              </span>
            )}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Nama
              </span>
              <input
                type="text"
                value={customer.name}
                placeholder="Nama pelanggan"
                onChange={(e) => onUpdateProfile("name", e.target.value)}
                className="w-full rounded-lg border border-bamboo/50 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-soft/40 focus:border-lacquer focus:outline-none focus:ring-2 focus:ring-lacquer/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Tanggal Lahir
              </span>
              <input
                type="date"
                value={customer.birthDate}
                onChange={(e) => onUpdateProfile("birthDate", e.target.value)}
                className="w-full rounded-lg border border-bamboo/50 bg-paper px-3 py-2 text-sm text-ink focus:border-lacquer focus:outline-none focus:ring-2 focus:ring-lacquer/20"
              />
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={onSwitchCustomer}
          className="self-start text-sm font-semibold text-ink-soft underline decoration-bamboo underline-offset-4 transition hover:text-lacquer sm:self-center"
        >
          Ganti Pelanggan
        </button>
      </div>
    </div>
  );
}
