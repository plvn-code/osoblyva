"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * pied-de-poule-style hero: three vertical video columns (desktop), one full-screen video with tabs (mobile).
 * Videos: 8-second muted loops cut from the studio's own reels (scripts/media.py).
 */
const COLS = [
  { video: "hero-body", title: "Ручний масаж", sub: "Релакс · лімфодренаж · остеопатичний підхід", href: "/poslugy#ruchnyi-masazh", book: "/zapys?dir=ruchnyi-masazh" },
  { video: "hero-device", title: "Апаратні методики", sub: "Starvac · Endospheres · пресотерапія", href: "/poslugy#aparatnyi-masazh", book: "/zapys?dir=aparatnyi-masazh" },
  { video: "hero-face", title: "Обличчя та SPA", sub: "Масаж обличчя · Comfort Zone · ритуали", href: "/poslugy#oblychchia", book: "/zapys?dir=oblychchia" },
];

export function Hero() {
  const [on, setOn] = useState(0);
  const [mobile, setMobile] = useState(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // mobile: auto-advance; only the visible video plays
  useEffect(() => {
    if (!mobile) {
      refs.current.forEach((v) => v?.play().catch(() => {}));
      return;
    }
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === on) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    });
    const t = setTimeout(() => setOn((x) => (x + 1) % COLS.length), 7000);
    return () => clearTimeout(t);
  }, [on, mobile]);

  return (
    <section className="hero" aria-label="OSOBLYVA — massage & spa studio">
      <div className="hero__cols">
        {COLS.map((c, i) => (
          <div key={c.video} className={`hero__col${i === on ? " is-on" : ""}`}>
            <video
              ref={(el) => { refs.current[i] = el; }}
              src={`/video/${c.video}.mp4`}
              poster={`/video/${c.video}.jpg`}
              muted
              loop
              playsInline
              autoPlay
              preload={i === 0 ? "auto" : "metadata"}
              aria-hidden
            />
            <div className="hero__shade" />
            <div className="hero__label">
              <Link href={c.href} className="hero__t">{c.title}</Link>
              <span className="hero__s">{c.sub}</span>
              <Link href={c.book} className="hero__book">Записатися</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="hero__tabs" role="tablist" aria-label="Напрями">
        {COLS.map((c, i) => (
          <button key={c.video} role="tab" aria-selected={i === on} className={i === on ? "is-on" : undefined} onClick={() => setOn(i)}>
            <span>{c.title}</span>
            <i style={i === on ? { animationDuration: "7s" } : undefined} />
          </button>
        ))}
      </div>
      <p className="hero__city">massage &amp; spa studio · Дніпро</p>
    </section>
  );
}
