"use client";

import { useStore } from "@/lib/store";

export function AddToBag({ slug, amount, label = "Додати в кошик" }: { slug: string; amount?: number; label?: string }) {
  const { add } = useStore();
  return <button className="btn btn--dark" onClick={() => add(slug, amount)}>{label}</button>;
}
