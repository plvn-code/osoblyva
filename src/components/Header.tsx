"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { Wordmark } from "./Logo";
import { IconBag, IconClose, IconMenu } from "./Icons";

/** Fixed header. On the home page it starts transparent over the video hero and turns white on scroll. */
export function Header() {
  const path = usePathname();
  const home = path === "/";
  const { count, ready, openBag } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menu);
  }, [menu]);

  const clear = home && !scrolled && !menu;
  return (
    <>
      <header className={`hdr${clear ? " hdr--clear" : ""}${menu ? " hdr--menu" : ""}`}>
        <div className="hdr__in">
          <button className="hdr__burger" aria-label={menu ? "Закрити меню" : "Меню"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            {menu ? <IconClose /> : <IconMenu />}
          </button>
          <nav className="hdr__nav" aria-label="Головне меню">
            {NAV.slice(0, 3).map((n) => (
              <Link key={n.href} href={n.href} className={path.startsWith(n.href) ? "is-on" : undefined}>{n.label}</Link>
            ))}
          </nav>
          <Link href="/" className="hdr__logo" aria-label="OSOBLYVA — на головну">
            <Wordmark />
            <span className="hdr__sub">massage &amp; spa studio</span>
          </Link>
          <nav className="hdr__nav hdr__nav--r" aria-label="Студія">
            {NAV.slice(3).map((n) => (
              <Link key={n.href} href={n.href} className={path.startsWith(n.href) ? "is-on" : undefined}>{n.label}</Link>
            ))}
          </nav>
          <div className="hdr__act">
            <button className="hdr__bag" onClick={openBag} aria-label={`Кошик${ready && count ? `, ${count}` : ""}`}>
              <IconBag />
              {ready && count > 0 && <span className="hdr__count">{count}</span>}
            </button>
            <Link href="/zapys" className="btn btn--pink btn--sm hdr__book">Записатися</Link>
          </div>
        </div>
      </header>
      <div className={`menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <nav className="menu__nav">
          <Link href="/zapys" tabIndex={menu ? 0 : -1}>Онлайн-запис</Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} tabIndex={menu ? 0 : -1}>{n.label}</Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={site.phoneHref} tabIndex={menu ? 0 : -1}>{site.phone}</a>
          <span>{site.address}, {site.city}</span>
          <span>{site.hours}</span>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" tabIndex={menu ? 0 : -1}>@{site.instagram}</a>
        </div>
      </div>
    </>
  );
}
