"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { lineInfo } from "@/lib/bag";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconClose, IconMinus, IconPlus } from "./Icons";
import { LogoMark } from "./Logo";

export function BagDrawer() {
  const { bag, bagOpen, closeBag, setQty, remove } = useStore();
  useEffect(() => {
    if (!bagOpen) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [bagOpen, closeBag]);

  const lines = bag.map((l) => ({ l, i: lineInfo(l) })).filter((x) => x.i);
  const total = lines.reduce((s, x) => s + x.i!.price * x.l.qty, 0);
  return (
    <div className={`drawer${bagOpen ? " is-open" : ""}`} aria-hidden={!bagOpen}>
      <button className="drawer__shade" aria-label="Закрити" tabIndex={-1} onClick={closeBag} />
      <aside className="drawer__panel" role="dialog" aria-label="Кошик">
        <div className="drawer__head">
          <span className="eyebrow">Кошик</span>
          <button onClick={closeBag} aria-label="Закрити кошик" className="iconbtn"><IconClose /></button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p>Кошик порожній</p>
            <Link href="/magazyn" className="link" onClick={closeBag}>Перейти до магазину</Link>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {lines.map(({ l, i }) => (
                <li key={l.key} className="bline">
                  <Link href={i!.href} onClick={closeBag} className="bline__img">
                    {i!.photo ? <Image src={i!.photo} alt="" width={120} height={150} /> : <span className="bline__cert"><LogoMark /></span>}
                  </Link>
                  <div className="bline__txt">
                    <Link href={i!.href} onClick={closeBag} className="bline__t">{i!.title}</Link>
                    <span className="bline__s">{i!.sub}</span>
                    <div className="qty">
                      <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Менше"><IconMinus /></button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Більше"><IconPlus /></button>
                    </div>
                  </div>
                  <div className="bline__r">
                    <span>{money(i!.price * l.qty)}</span>
                    <button className="bline__rm" onClick={() => remove(l.key)}>Видалити</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__sum"><span>Разом</span><span>{money(total)}</span></div>
              <Link href="/checkout" className="btn btn--dark btn--block" onClick={closeBag}>Оформити замовлення</Link>
              <p className="note">Самовивіз зі студії або доставка Новою Поштою. Оплата після підтвердження адміністратором.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
