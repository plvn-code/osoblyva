import Link from "next/link";
import { NAV, site } from "@/lib/site";
import { LogoFull } from "./Logo";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__in">
        <div className="ftr__brand">
          <LogoFull className="ftr__logo" />
          <p>Місце, де тіло стає кращим, а жінка відчуває себе особливою.</p>
        </div>
        <div className="ftr__col">
          <h3>Студія</h3>
          <Link href="/zapys">Онлайн-запис</Link>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </div>
        <div className="ftr__col">
          <h3>Контакти</h3>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.maps} target="_blank" rel="noopener noreferrer">{site.address}, {site.city}</a>
          <span>{site.hours}</span>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram @{site.instagram}</a>
        </div>
        <div className="ftr__col">
          <h3>Покупцям</h3>
          <Link href="/pro-studiyu#pravyla">Рекомендації перед візитом</Link>
          <Link href="/magazyn#dostavka">Доставка та оплата</Link>
          <Link href="/pro-studiyu#community">OSOBLYVA Community</Link>
        </div>
      </div>
      <div className="wrap ftr__bot">
        <span>© {new Date().getFullYear()} {site.full}</span>
        <span>{site.city}, Україна</span>
      </div>
    </footer>
  );
}
