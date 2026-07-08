"use client";

import { FormEvent, useState } from "react";

type PhoneLookupFormProps = {
  onLookup: (phone: string) => void;
};

export default function PhoneLookupForm({ onLookup }: PhoneLookupFormProps) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/[^0-9]/g, "");
    if (digits.length < 8) {
      setError("Masukkan nomor HP yang valid (minimal 8 digit).");
      return;
    }
    setError("");
    onLookup(digits);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-bamboo/40 bg-white/70 p-6 shadow-ticket"
    >
      <label
        htmlFor="phone"
        className="mb-2 block font-display text-sm font-semibold uppercase tracking-wide text-ink-soft"
      >
        Nomor HP Pelanggan
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoFocus
          placeholder="08xxxxxxxxxx"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border border-bamboo/50 bg-paper px-4 py-3 font-mono text-lg tracking-wide text-ink placeholder:text-ink-soft/40 focus:border-lacquer focus:outline-none focus:ring-2 focus:ring-lacquer/30"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-lacquer px-6 py-3 font-display font-semibold text-paper transition hover:bg-lacquer-dark focus:outline-none focus:ring-2 focus:ring-lacquer/50 focus:ring-offset-2 focus:ring-offset-paper active:scale-[0.98]"
        >
          Cari Pelanggan
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-lacquer-dark">{error}</p>}
    </form>
  );
}
