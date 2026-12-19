import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf">
      <div>
        <span className="eyebrow">404</span>
        <h1 className="h-lg" style={{ marginTop: 14 }}>Сторінку не знайдено</h1>
        <div className="row"><Link href="/" className="btn btn--dark">На головну</Link><Link href="/zapys" className="link">Онлайн-запис</Link></div>
      </div>
    </div>
  );
}
