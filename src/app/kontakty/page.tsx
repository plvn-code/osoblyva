import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Контакти", description: `OSOBLYVA: ${site.address}, ${site.city}. ${site.hours}. ${site.phone}.` };

export default function Page() {
  return (
    <div className="inner-top">
      <section className="sec" style={{ paddingTop: "clamp(40px, 6vw, 80px)" }}>
        <div className="wrap contacts">
          <div>
            <span className="eyebrow">Контакти</span>
            <h1 className="h-xl" style={{ marginTop: 16 }}>Чекаємо на вас</h1>
            <dl>
              <div><dt>Адреса</dt><dd><a href={site.maps} target="_blank" rel="noopener noreferrer">{site.address}, {site.city}</a><br /><span className="note">{site.addressNote}</span></dd></div>
              <div><dt>Графік</dt><dd>{site.hours}</dd></div>
              <div><dt>Телефон</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>Instagram</dt><dd><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></dd></div>
            </dl>
            <div className="row">
              <Link href="/zapys" className="btn btn--pink">Записатися онлайн</Link>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn--line">Маршрут</a>
            </div>
          </div>
          <div className="split__img"><Image src="/media/sign.jpg" alt="Вивіска OSOBLYVA massage & spa у студії" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
        </div>
      </section>
    </div>
  );
}
