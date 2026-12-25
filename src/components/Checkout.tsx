"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { lineInfo } from "@/lib/bag";
import { money } from "@/lib/format";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { LogoMark } from "./Logo";

const DELIVERY = [
  { id: "pickup", label: "Самовивіз зі студії", sub: `${site.address}, щодня 9:00–20:00` },
  { id: "np", label: "Нова Пошта", sub: "Відділення, поштомат або кур’єр — за тарифами перевізника" },
];
const PAY = [
  { id: "card", label: "Оплата карткою після підтвердження", sub: "Надішлемо реквізити або посилання на оплату" },
  { id: "cod", label: "При отриманні", sub: "У студії або накладеним платежем Нової Пошти" },
];

export function Checkout() {
  const { bag, ready, clearBag, contact, saveContact } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+380 ");
  const [delivery, setDelivery] = useState("pickup");
  const [city, setCity] = useState("");
  const [branch, setBranch] = useState("");
  const [pay, setPay] = useState("card");
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: string; direct?: boolean } | null>(null);
  useEffect(() => {
    if (contact) { setName(contact.name); setPhone(contact.phone); }
  }, [contact]);

  const lines = bag.map((l) => ({ l, i: lineInfo(l) })).filter((x) => x.i);
  const total = lines.reduce((s, x) => s + x.i!.price * x.l.qty, 0);
  const valid = lines.length > 0 && name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 12 && (delivery === "pickup" || (city.trim() && branch.trim()));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: bag.map((l) => ({ slug: l.slug, variant: l.variant, amount: l.amount, qty: l.qty })), name, phone, delivery, city, branch, pay, comment, website: "" }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Помилка");
      saveContact({ name: name.trim(), phone: phone.trim() });
      if (data.direct && data.text) navigator.clipboard?.writeText(data.text).catch(() => {});
      clearBag();
      setDone({ id: data.id, direct: data.direct });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не вдалося надіслати замовлення.");
    } finally {
      setBusy(false);
    }
  }

  if (done)
    return (
      <div className="done">
        <LogoMark className="done__mark" />
        <span className="eyebrow">Замовлення {done.id}</span>
        <h1 className="h-lg" style={{ marginTop: 14 }}>Дякуємо!</h1>
        <p className="lead">
          {done.direct
            ? "Текст замовлення скопійовано — надішліть його нам в Instagram або зателефонуйте, і ми все підтвердимо."
            : "Адміністратор перевірить наявність і зв’яжеться з вами, щоб підтвердити замовлення та оплату."}
        </p>
        <div className="row">
          {done.direct && <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--pink">Написати в Instagram</a>}
          <Link href="/magazyn" className="btn btn--line">Повернутися до магазину</Link>
        </div>
      </div>
    );

  if (ready && lines.length === 0)
    return (
      <div className="done">
        <h1 className="h-lg">Кошик порожній</h1>
        <div className="row"><Link href="/magazyn" className="btn btn--dark">До магазину</Link><Link href="/sertyfikaty" className="link">Сертифікати</Link></div>
      </div>
    );

  return (
    <form className="checkout" onSubmit={submit}>
      <div>
        <section className="ck-sec">
          <h2>Контакти</h2>
          <div className="form form--2">
            <label className="fld"><span>Ім’я та прізвище</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
            <label className="fld"><span>Телефон</span><input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" required /></label>
          </div>
        </section>
        <section className="ck-sec">
          <h2>Отримання</h2>
          {DELIVERY.map((d) => (
            <label key={d.id} className={`radio${delivery === d.id ? " is-on" : ""}`}>
              <input type="radio" name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
              <i /><span><b>{d.label}</b><small>{d.sub}</small></span>
            </label>
          ))}
          {delivery === "np" && (
            <div className="form form--2">
              <label className="fld"><span>Місто</span><input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" /></label>
              <label className="fld"><span>Відділення / поштомат / адреса</span><input value={branch} onChange={(e) => setBranch(e.target.value)} /></label>
            </div>
          )}
        </section>
        <section className="ck-sec">
          <h2>Оплата</h2>
          {PAY.map((d) => (
            <label key={d.id} className={`radio${pay === d.id ? " is-on" : ""}`}>
              <input type="radio" name="pay" checked={pay === d.id} onChange={() => setPay(d.id)} />
              <i /><span><b>{d.label}</b><small>{d.sub}</small></span>
            </label>
          ))}
          <div className="form">
            <label className="fld"><span>Коментар</span><textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Тип шкіри, побажання, дата, до якої потрібен сертифікат…" /></label>
          </div>
        </section>
      </div>
      <aside className="sum">
        <h2>Замовлення</h2>
        <ul className="sum__list">
          {lines.map(({ l, i }) => (
            <li key={l.key} style={{ gridTemplateColumns: "52px 1fr auto" }}>
              <span style={{ position: "relative", aspectRatio: "4/5", background: i!.photo ? "var(--card)" : "var(--blush)", display: "grid", placeItems: "center", color: "var(--rose)" }}>
                {i!.photo ? <Image src={i!.photo} alt="" fill sizes="52px" style={{ objectFit: "cover" }} /> : <LogoMark className="ic" />}
              </span>
              <span>{i!.title}<small>{i!.sub} · {l.qty} шт</small></span>
              <span>{money(i!.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="sum__row"><span>Доставка</span><b>{delivery === "pickup" ? "безкоштовно" : "за тарифами НП"}</b></div>
        <div className="sum__total"><span>Разом</span><span>{money(total)}</span></div>
        {error && <p className="err" style={{ marginTop: 12 }}>{error}</p>}
        <button className="btn btn--pink btn--block" disabled={!valid || busy}>{busy ? "Надсилаємо…" : "Підтвердити замовлення"}</button>
        <p className="note" style={{ marginTop: 12 }}>Онлайн-оплати на сайті немає — адміністратор підтвердить наявність і узгодить оплату.</p>
      </aside>
    </form>
  );
}
