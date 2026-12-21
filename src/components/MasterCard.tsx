import Image from "next/image";
import Link from "next/link";
import { servicesOf, type Master } from "@/data/team";
import { directionsFor } from "@/lib/services";

export function MasterCard({ m, sizes = "(max-width: 700px) 50vw, 25vw" }: { m: Master; sizes?: string }) {
  const dirs = directionsFor(servicesOf(m.id)).map((d) => d.title);
  return (
    <article className="mcard">
      <Link href={`/spetsialisty/${m.slug}`} className="mcard__img">
        <Image src={m.photo} alt={m.name} fill sizes={sizes} />
      </Link>
      <div className="mcard__txt">
        <Link href={`/spetsialisty/${m.slug}`} className="mcard__name">{m.name}</Link>
        <span className="mcard__role">{m.role}</span>
        <span className="mcard__dirs">{dirs.join(" · ")}</span>
        <div className="mcard__acts">
          <Link href={`/spetsialisty/${m.slug}`} className="link">Про спеціаліста</Link>
          <Link href={`/zapys?m=${m.id}`} className="link link--rose">Записатися</Link>
        </div>
      </div>
    </article>
  );
}
