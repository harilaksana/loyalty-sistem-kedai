export type Customer = {
  phone: string;
  name: string;
  birthDate: string; // format: YYYY-MM-DD
  points: number;
  createdAt: string; // ISO timestamp
};

export type TransactionLogEntry = {
  id: string;
  phone: string;
  type: "purchase" | "redeem";
  label: string;
  pointsDelta: number;
  timestamp: string;
};

export type Reward = {
  id: string;
  name: string;
  cost: number;
};
