"use client";

import { useEffect, useRef, useState } from "react";
import { Customer, Reward } from "@/lib/types";
import {
  addLog,
  getCustomer,
  getOrCreateCustomer,
  saveCustomer,
} from "@/lib/storage";
import PhoneLookupForm from "./PhoneLookupForm";
import CustomerTicket from "./CustomerTicket";
import TransactionSection from "./TransactionSection";
import RewardsSection from "./RewardsSection";

const POINTS_PER_PORTION = 20;

type Notice = { message: string; tone: "success" | "info" };

export default function CashierApp() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [wasNew, setWasNew] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    };
  }, []);

  function showNotice(message: string, tone: Notice["tone"] = "success") {
    setNotice({ message, tone });
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3200);
  }

  function handleLookup(phone: string) {
    const existing = getCustomer(phone);
    const record = getOrCreateCustomer(phone);
    setCustomer(record);
    setWasNew(!existing);
    if (!existing) {
      showNotice(
        "Pelanggan baru terdaftar dengan 0 poin. Lengkapi nama & tanggal lahirnya.",
        "info"
      );
    }
  }

  function handleUpdateProfile(field: "name" | "birthDate", value: string) {
    if (!customer) return;
    const updated = { ...customer, [field]: value };
    setCustomer(updated);
    saveCustomer(updated);
  }

  function handleAddTransaction(portions: number) {
    if (!customer) return;
    const earned = portions * POINTS_PER_PORTION;
    const updated = { ...customer, points: customer.points + earned };
    setCustomer(updated);
    saveCustomer(updated);
    addLog({
      id: crypto.randomUUID(),
      phone: customer.phone,
      type: "purchase",
      label: `${portions} porsi dimsum/pangsit`,
      pointsDelta: earned,
      timestamp: new Date().toISOString(),
    });
    showNotice(`+${earned} poin ditambahkan (${portions} porsi).`);
  }

  function handleClaim(reward: Reward) {
    if (!customer || customer.points < reward.cost) return;
    const updated = { ...customer, points: customer.points - reward.cost };
    setCustomer(updated);
    saveCustomer(updated);
    addLog({
      id: crypto.randomUUID(),
      phone: customer.phone,
      type: "redeem",
      label: reward.name,
      pointsDelta: -reward.cost,
      timestamp: new Date().toISOString(),
    });
    showNotice(`Hadiah "${reward.name}" berhasil diklaim. −${reward.cost} poin.`);
  }

  function handleSwitchCustomer() {
    setCustomer(null);
    setWasNew(false);
    setNotice(null);
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10 sm:py-16">
      <header className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-soft">
          Kasir · Loyalty Counter
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-lacquer">
          thechangjho
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Dimsum &amp; Pangsit — 1 porsi = {POINTS_PER_PORTION} poin
        </p>
      </header>

      {notice && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium shadow-sm ${
            notice.tone === "success"
              ? "border-jade/30 bg-jade-light text-jade"
              : "border-gold/30 bg-gold-light/20 text-gold"
          }`}
        >
          {notice.message}
        </div>
      )}

      {!customer ? (
        <PhoneLookupForm onLookup={handleLookup} />
      ) : (
        <div className="flex flex-col gap-6">
          <CustomerTicket
            customer={customer}
            isNew={wasNew}
            onUpdateProfile={handleUpdateProfile}
            onSwitchCustomer={handleSwitchCustomer}
          />
          <TransactionSection onAddTransaction={handleAddTransaction} />
          <RewardsSection points={customer.points} onClaim={handleClaim} />
        </div>
      )}

      <footer className="mt-auto pt-6 text-center text-xs text-ink-soft/70">
        Data tersimpan secara lokal di browser perangkat ini (localStorage).
      </footer>
    </div>
  );
}
