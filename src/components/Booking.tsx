"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { TEAM, canDo } from "@/data/team";
import { ALL, DIRECTIONS, byId, estDur, variantLabel } from "@/lib/services";
import { durText, money } from "@/lib/format";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconCheck, IconChevron, IconClock, IconClose, IconPhone, IconPin, IconSearch } from "./Icons";
import { LogoMark } from "./Logo";

/**
 * Online booking in four steps (pied-de-poule flow): procedure → master → day & time → contacts.
 * The request goes to the admins' Telegram (/api/booking); they confirm the exact slot in Altegio and call back.
 */
const STEPS = ["Процедура", "Спеціаліст", "Час", "Контакти"];
const CHANNELS = [
  { id: "call", label: "Дзвінок" },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
  { id: "instagram", label: "Instagram" },
];
const WD = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const MON = ["січ", "лют", "бер", "кві", "тра", "чер", "лип", "сер", "вер", "жов", "лис", "гру"];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function days(n = 21) {
  const out: Date[] = [];
  const now = new Date();
  for (let i = 0; i < n; i++) out.push(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
  return out;
}

export function Booking() {
  const params = useSearchParams();
  const { contact, saveContact } = useStore();
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<number[]>([]);
  const [dir, setDir] = useState<string>("all");
  const [q, setQ] = useState("");
  const [openG, setOpenG] = useState<string | null>(null);
  const [master, setMaster] = useState<number>(0);
  /** came from a specialist page (?m=) — the procedure list shows only what she performs */
  const [onlyM, setOnlyM] = useState(false);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+380 ");
  const [channel, setChannel] = useState("call");
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: string; text?: string; direct?: boolean } | null>(null);
  const top = useRef<HTMLDivElement>(null);

  // preselect from ?s=<variant id> / ?dir=<direction>
  useEffect(() => {
    const mid = Number(params.get("m"));
    if (mid && TEAM.some((x) => x.id === mid)) {
      setMaster(mid);
      setOnlyM(true);
    }
    const s = Number(params.get("s"));
    const d = params.get("dir");
    const svc = s ? byId(s) : undefined;
    if (svc) {
      setSel([svc.id]);
      setDir(svc.dir);
      const g = DIRECTIONS.find((x) => x.slug === svc.dir)?.groups.find((x) => x.title === svc.group);
      if (g) setOpenG(`${svc.dir}:${g.key}`);
    } else if (d && DIRECTIONS.some((x) => x.slug === d)) setDir(d);
  }, [params]);
  useEffect(() => {
    if (contact) {
      setName(contact.name);
      setPhone(contact.phone);
    }
  }, [contact]);

  const chosen = sel.map(byId).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const total = chosen.reduce((s, x) => s + x.variant.price, 0);
  const minutes = chosen.reduce((s, x) => s + (x.addon ? (x.variant.dur ?? 0) : estDur(x.variant)), 0);
  const main = chosen.filter((x) => !x.addon);

  // masters offered: those who perform every chosen procedure (Altegio staff × services)
  const able = TEAM.filter((m) => main.every((x) => canDo(m.id, x.id)));
  const masters = able.length ? able : TEAM;
  const masterObj = TEAM.find((m) => m.id === master);
  useEffect(() => {
    if (master && !masters.some((m) => m.id === master)) setMaster(0);
  }, [master, masters]);

  const dayList = useMemo(() => days(), []);
  const slots = useMemo(() => {
    if (!date) return [];
    const dur = Math.max(30, minutes || 60);
    const out: { t: string; off: boolean }[] = [];
    const now = new Date();
    const today = iso(now) === date;
    for (let m = site.open * 60; m + dur <= site.close * 60; m += 30) {
      const t = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
      const off = today && m < now.getHours() * 60 + now.getMinutes() + 60;
      out.push({ t, off });
    }
    return out;
  }, [date, minutes]);
  useEffect(() => {
    if (time && !slots.some((s) => s.t === time && !s.off)) setTime("");
  }, [slots, time]);

  const ok = [main.length > 0, true, Boolean(date && time), name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 12];
  const canGo = (i: number) => ok.slice(0, i).every(Boolean);

  const go = (i: number) => {
    if (!canGo(i)) return;
    setStep(i);
    setError("");
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggle = (id: number) => setSel((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const mine = (id: number) => !(onlyM && master) || canDo(master, id);
    if (needle) return { search: ALL.filter((s) => mine(s.id) && `${s.name} ${s.group}`.toLowerCase().includes(needle)), mine, dirs: undefined };
    return { search: undefined, dirs: DIRECTIONS.filter((d) => (dir === "all" || d.slug === dir) && ALL.some((s) => s.dir === d.slug && mine(s.id))), mine };
  }, [q, dir, onlyM, master]);

  async function submit() {
    if (!ok.every(Boolean) || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ services: sel, master, date, time, name, phone, channel, comment, website: "" }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Помилка");
      saveContact({ name: name.trim(), phone: phone.trim() });
      if (data.direct && data.text) navigator.clipboard?.writeText(data.text).catch(() => {});
      setDone({ id: data.id, text: data.text, direct: data.direct });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам.");
    } finally {
      setBusy(false);
    }
  }

  const dateObj = date ? new Date(`${date}T00:00:00`) : null;
  const dateText = dateObj ? `${WD[dateObj.getDay()]}, ${dateObj.getDate()} ${MON[dateObj.getMonth()]}` : "";

  if (done) {
    return (
      <div className="bk">
        <div className="done">
          <LogoMark className="done__mark" />
          <span className="eyebrow">Запит {done.id}</span>
          <h1 className="h-lg" style={{ marginTop: 14 }}>{done.direct ? "Майже готово" : "Дякуємо, запит прийнято"}</h1>
          <p className="lead">
            {done.direct
              ? "Щоб закріпити час, надішліть запит адміністратору — зателефонуйте або напишіть нам в Instagram. Текст запиту вже скопійовано."
              : `Адміністратор перевірить розклад спеціалістів і зв’яжеться з вами${channel === "call" ? " телефоном" : ` у ${CHANNELS.find((c) => c.id === channel)?.label}`} протягом робочого дня, щоб підтвердити запис.`}
          </p>
          <div className="done__card">
            {chosen.map((x) => `${x.name}${variantLabel(x.variant) ? ` (${variantLabel(x.variant)})` : ""}`).join("\n")}
            {"\n"}{dateText}, {time} · {masterObj ? masterObj.name : "будь-який спеціаліст"}
            {"\n"}Разом: {money(total)}
          </div>
          <p className="note" style={{ marginTop: 18 }}>За годину до та після масажу не бажано їсти. Якщо плани зміняться — попередьте адміністратора завчасно.</p>
          <div className="row">
            {done.direct ? (
              <>
                <a href={site.phoneHref} className="btn btn--pink">Зателефонувати</a>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--line">Написати в Instagram</a>
              </>
            ) : (
              <Link href="/" className="btn btn--line">На головну</Link>
            )}
            <Link href="/magazyn" className="link">Домашній догляд</Link>
          </div>
        </div>
      </div>
    );
  }

  const Summary = (
    <div className="sum">
      <h2>Ваш запис</h2>
      {chosen.length === 0 ? (
        <p className="sum__empty">Оберіть одну або кілька процедур — можна поєднати масаж з обгортанням чи пресотерапією.</p>
      ) : (
        <ul className="sum__list">
          {chosen.map((x) => (
            <li key={x.id}>
              <span>{x.name}{variantLabel(x.variant) && <small>{variantLabel(x.variant)}</small>}</span>
              <span>{money(x.variant.price)}</span>
              <button onClick={() => toggle(x.id)} aria-label={`Прибрати ${x.name}`}><IconClose /></button>
            </li>
          ))}
        </ul>
      )}
      {step > 0 && <div className="sum__row"><span>Спеціаліст</span><b>{masterObj ? masterObj.name : "Будь-який вільний"}</b></div>}
      {date && time && <div className="sum__row"><span>Дата й час</span><b>{dateText}, {time}</b></div>}
      {minutes > 0 && <div className="sum__row"><span>Тривалість</span><b>≈ {durText(minutes)}</b></div>}
      <div className="sum__total"><span>Разом</span><span>{money(total)}</span></div>
      {step < 3 ? (
        <button className="btn btn--dark btn--block" disabled={!ok[step]} onClick={() => go(step + 1)}>Далі</button>
      ) : (
        <button className="btn btn--pink btn--block" disabled={!ok.every(Boolean) || busy} onClick={submit}>{busy ? "Надсилаємо…" : "Записатися"}</button>
      )}
      <div className="sum__info">
        <div><IconPin />{site.address}, {site.city}</div>
        <div><IconClock />{site.hours}</div>
        <div><IconPhone /><a href={site.phoneHref}>{site.phone}</a></div>
      </div>
    </div>
  );

  return (
    <div className="bk" ref={top}>
      <div className="bk__bar">
        <div className="bk__steps">
          {STEPS.map((s, i) => (
            <button key={s} className={i === step ? "is-on" : i < step ? "is-done" : undefined} disabled={!canGo(i)} onClick={() => go(i)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="wrap bk__in">
        <div className="bk__main">
          {step === 0 && (
            <>
              <span className="eyebrow">Онлайн-запис</span>
              <h1>Що робимо?</h1>
              <p className="note">Можна обрати кілька процедур. Ціни — за одну процедуру.</p>
              {onlyM && masterObj && (
                <div className="bk__who">
                  <Image src={masterObj.photo} alt="" width={44} height={58} />
                  <span>Процедури, які виконує <b>{masterObj.name}</b></span>
                  <button className="link" onClick={() => setOnlyM(false)}>Показати всі</button>
                </div>
              )}
              <label className="bk__search">
                <IconSearch />
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Пошук: лімфодренаж, Starvac, обличчя…" aria-label="Пошук процедури" />
              </label>
              {!q && (
                <div className="bk__chips">
                  <button className={`chip${dir === "all" ? " chip--on" : ""}`} onClick={() => setDir("all")}>Усі</button>
                  {DIRECTIONS.map((d) => (
                    <button key={d.slug} className={`chip${dir === d.slug ? " chip--on" : ""}`} onClick={() => setDir(d.slug)}>{d.title}</button>
                  ))}
                </div>
              )}
              <div className="bk__list">
                {list.search ? (
                  list.search.length ? (
                    list.search.map((s) => <Opt key={s.id} s={s} on={sel.includes(s.id)} toggle={toggle} />)
                  ) : (
                    <p className="note" style={{ padding: 22 }}>Нічого не знайдено. Спробуйте інше слово або зателефонуйте нам.</p>
                  )
                ) : (
                  list.dirs!.flatMap((d) =>
                    d.groups.map((g) => {
                      const key = `${d.slug}:${g.key}`;
                      const items = ALL.filter((s) => s.dir === d.slug && s.group === g.title && list.mine(s.id));
                      if (!items.length) return null;
                      const picked = items.filter((s) => sel.includes(s.id)).length;
                      const isOpen = openG === key || (openG === null && dir !== "all" && d.groups[0].key === g.key);
                      return (
                        <div key={key} className={`bk__grp${isOpen ? " is-open" : ""}`}>
                          <button onClick={() => setOpenG(isOpen ? "" : key)} aria-expanded={isOpen}>
                            <span style={{ color: "inherit", letterSpacing: "inherit" }}>{dir === "all" && g.title !== d.title ? `${d.title} · ` : ""}{g.title}</span>
                            <span>{picked ? `обрано ${picked}` : items.length}<IconChevron /></span>
                          </button>
                          {isOpen && items.map((s) => <Opt key={s.id} s={s} on={sel.includes(s.id)} toggle={toggle} />)}
                        </div>
                      );
                    }),
                  )
                )}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <span className="eyebrow">Крок 2</span>
              <h1>До кого?</h1>
              <p className="note">
                {able.length ? "Показані спеціалісти, які виконують обрані процедури. Оберіть спеціаліста або залиште вибір нам." : "Обрані процедури виконують різні спеціалісти — адміністратор складе для вас зручний візит."}
              </p>
              <div className="masters">
                <button className={`mst${master === 0 ? " is-on" : ""}`} onClick={() => setMaster(0)}>
                  <span className="mst__img"><span className="mst__any"><LogoMark /></span></span>
                  <span className="mst__t"><b>Будь-який спеціаліст</b><span>Найближчий вільний час</span></span>
                </button>
                {masters.map((m) => (
                  <button key={m.id} className={`mst${master === m.id ? " is-on" : ""}`} onClick={() => setMaster(m.id)}>
                    <span className="mst__img"><Image src={m.photo} alt="" fill sizes="200px" /></span>
                    <span className="mst__t"><b>{m.name}</b><span>{m.role}</span></span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="eyebrow">Крок 3</span>
              <h1>Коли зручно?</h1>
              <p className="note">Оберіть бажаний день і час. Адміністратор підтвердить його або запропонує найближчий вільний варіант.</p>
              <div className="days" role="listbox" aria-label="День">
                {dayList.map((d, i) => {
                  const v = iso(d);
                  return (
                    <button key={v} role="option" aria-selected={date === v} className={`day${date === v ? " is-on" : ""}`} onClick={() => setDate(v)}>
                      <small>{i === 0 ? "Сьогодні" : i === 1 ? "Завтра" : WD[d.getDay()]}</small>
                      <b>{d.getDate()}</b>
                      <span>{MON[d.getMonth()]}</span>
                    </button>
                  );
                })}
              </div>
              {date && (
                <>
                  <p className="slots-t">Час початку · {dateText}</p>
                  <div className="slots">
                    {slots.map((s) => (
                      <button key={s.t} className={`slot${time === s.t ? " is-on" : ""}`} disabled={s.off} onClick={() => setTime(s.t)}>{s.t}</button>
                    ))}
                  </div>
                  {slots.every((s) => s.off) && <p className="note" style={{ marginTop: 14 }}>На сьогодні час уже минув — оберіть інший день.</p>}
                </>
              )}
            </>
          )}

          {step === 3 && (
            <>
              <span className="eyebrow">Крок 4</span>
              <h1>Ваші контакти</h1>
              <p className="note">Ми надішлемо підтвердження та нагадаємо про візит.</p>
              <div className="form form--2">
                <label className="fld"><span>Ім’я</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" required /></label>
                <label className="fld"><span>Телефон</span><input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" required /></label>
                <div className="fld fld--full">
                  <span>Як з вами зв’язатися</span>
                  <div className="seg">
                    {CHANNELS.map((c) => (
                      <button key={c.id} type="button" className={`chip${channel === c.id ? " chip--on" : ""}`} onClick={() => setChannel(c.id)}>{c.label}</button>
                    ))}
                  </div>
                </div>
                <label className="fld fld--full"><span>Коментар (необов’язково)</span><textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Побажання, протипоказання, вагітність, перший візит…" /></label>
              </div>
              <p className="note" style={{ marginTop: 18 }}>
                Натискаючи «Записатися», ви погоджуєтесь з <Link href="/pro-studiyu#pravyla" className="link" style={{ fontSize: 10 }}>правилами відвідування</Link>.
              </p>
              {error && <p className="err" style={{ marginTop: 14 }}>{error}</p>}
            </>
          )}
        </div>
        <div className={`bk__aside${step === 3 ? " is-last" : ""}`}>{Summary}</div>
      </div>
      {step < 3 && (
        <div className="bk__mbar">
          <div>
            <b>{chosen.length ? money(total) : "Оберіть процедуру"}</b>
            {chosen.length > 0 && <span>{chosen.length} · ≈ {durText(minutes)}</span>}
          </div>
          <button className="btn btn--dark" disabled={!ok[step]} onClick={() => go(step + 1)}>Далі</button>
        </div>
      )}
    </div>
  );
}

function Opt({ s, on, toggle }: { s: (typeof ALL)[number]; on: boolean; toggle: (id: number) => void }) {
  const meta = [variantLabel(s.variant), s.addon ? "доповнення" : null].filter(Boolean).join(" · ");
  return (
    <label className={`opt${on ? " is-on" : ""}`}>
      <input type="checkbox" checked={on} onChange={() => toggle(s.id)} />
      <span className="opt__box"><IconCheck /></span>
      <span className="opt__n">{s.name}{meta && <span className="opt__m">{meta}</span>}</span>
      <span className="opt__p">{money(s.variant.price)}</span>
    </label>
  );
}
