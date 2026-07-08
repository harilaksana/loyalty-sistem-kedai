import { Customer, TransactionLogEntry } from "./types";

const CUSTOMERS_KEY = "thechangjho:customers";
const LOG_KEY = "thechangjho:log";

// Normalize phone numbers so "0812..." and "+62812..." style typos
// still map to the same customer record.
export function normalizePhone(raw: string): string {
  return raw.replace(/[^0-9]/g, "");
}

function readAll(): Record<string, Customer> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(CUSTOMERS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, Customer>) : {};
  } catch {
    return {};
  }
}

function writeAll(customers: Record<string, Customer>) {
  window.localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
}

export function getCustomer(phone: string): Customer | null {
  const all = readAll();
  return all[normalizePhone(phone)] ?? null;
}

// Returns the existing customer, or creates a fresh one with 0 points.
export function getOrCreateCustomer(phone: string): Customer {
  const key = normalizePhone(phone);
  const all = readAll();
  if (all[key]) return all[key];

  const fresh: Customer = {
    phone: key,
    name: "",
    birthDate: "",
    points: 0,
    createdAt: new Date().toISOString(),
  };
  all[key] = fresh;
  writeAll(all);
  return fresh;
}

export function saveCustomer(customer: Customer) {
  const all = readAll();
  all[customer.phone] = customer;
  writeAll(all);
}

export function addLog(entry: TransactionLogEntry) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LOG_KEY);
    const log: TransactionLogEntry[] = raw ? JSON.parse(raw) : [];
    log.unshift(entry);
    window.localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 200)));
  } catch {
    // ignore quota/parse errors — logging is best-effort
  }
}

export function getLogForPhone(phone: string): TransactionLogEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOG_KEY);
    const log: TransactionLogEntry[] = raw ? JSON.parse(raw) : [];
    return log.filter((entry) => entry.phone === normalizePhone(phone));
  } catch {
    return [];
  }
}
