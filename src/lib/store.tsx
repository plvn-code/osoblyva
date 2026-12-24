"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Client store (localStorage): shopping bag (products + gift certificates), remembered contact details.
 * Orders and booking requests go to the studio's Telegram via /api/orders and /api/booking.
 */
export interface BagLine {
  key: string;
  /** product slug, or "cert" for a gift certificate */
  slug: string;
  /** variant key (shade / size) */
  variant?: string;
  /** certificate amount in ₴ (only for certificates) */
  amount?: number;
  qty: number;
}
export interface Contact { name: string; phone: string; }

interface StoreValue {
  ready: boolean;
  bag: BagLine[];
  count: number;
  bagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  add: (slug: string, opts?: { amount?: number; variant?: string }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clearBag: () => void;
  contact: Contact | null;
  saveContact: (c: Contact) => void;
}

const K = { bag: "osoblyva.bag.v2", contact: "osoblyva.contact.v1" };
function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep in memory */
  }
}

const Ctx = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [contact, setContact] = useState<Contact | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    setBag(read(K.bag, []));
    setContact(read(K.contact, null));
    setReady(true);
  }, []);
  useEffect(() => void (ready && write(K.bag, bag)), [bag, ready]);
  useEffect(() => void (ready && write(K.contact, contact)), [contact, ready]);
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", bagOpen);
  }, [bagOpen]);

  const add = useCallback((slug: string, opts: { amount?: number; variant?: string } = {}) => {
    const { amount, variant } = opts;
    const key = amount ? `${slug}:${amount}` : variant ? `${slug}|${variant}` : slug;
    setBag((prev) => {
      const hit = prev.find((l) => l.key === key);
      if (hit) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + 1) } : l));
      return [...prev, { key, slug, amount, variant, qty: 1 }];
    });
    setBagOpen(true);
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setBag((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, qty) } : l))));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      bag,
      count: bag.reduce((s, l) => s + l.qty, 0),
      bagOpen,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      add,
      setQty,
      remove: (key) => setBag((prev) => prev.filter((l) => l.key !== key)),
      clearBag: () => setBag([]),
      contact,
      saveContact: setContact,
    }),
    [ready, bag, bagOpen, add, setQty, contact],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}
