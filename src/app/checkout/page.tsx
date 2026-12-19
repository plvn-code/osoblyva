import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";

export const metadata: Metadata = { title: "Оформлення замовлення" };

export default function Page() {
  return (
    <>
      <header className="phead wrap wrap--narrow" style={{ paddingBottom: 32 }}>
        <span className="eyebrow">Магазин</span>
        <h1 className="h-lg" style={{ marginTop: 14 }}>Оформлення замовлення</h1>
      </header>
      <div className="wrap"><Checkout /></div>
    </>
  );
}
