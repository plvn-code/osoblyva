import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MasterCard } from "@/components/MasterCard";
import { TEAM, firstName, masterBySlug, servicesOf } from "@/data/team";
import { directionsFor, variantLabel } from "@/lib/services";
import { money, plural } from "@/lib/format";

type Params = Promise<{ slug: string }>;
export function generateStaticParams() {
  return TEAM.map((m) => ({ slug: m.slug }));
}
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const m = masterBySlug((await params).slug);
  return m ? { title: m.name, description: `${m.name} — ${m.role.toLowerCase()} у студії OSOBLYVA, Дніпро. Процедури, ціни та онлайн-запис.` } : {};
}

export default async function Page({ params }: { params: Params }) {
  const m = masterBySlug((await params).slug);
  if (!m) notFound();
  const ids = servicesOf(m.id);
  const dirs = directionsFor(ids);
  const areas = dirs.map((d) => d.title.replace(/^[А-ЯІЇЄҐ]/, (c) => c.toLowerCase()));
  const name = firstName(m);
  const others = TEAM.filter((x) => x.kind === m.kind && x.id !== m.id).slice(0, 4);
  return (
    <div className="inner-top">
      <div className="wrap">
        <p className="crumbs" style={{ padding: "18px 0 26px" }}><Link href="/spetsialisty">Спеціалісти</Link> / {m.name}</p>
        <div className="mp">
          <div className="mp__img"><Image src={m.photo} alt={m.name} fill priority sizes="(max-width: 860px) 100vw, 42vw" /></div>
          <div className="mp__txt">
            <span className="eyebrow">{m.role}</span>
            <h1 className="h-xl">{m.name}</h1>
            <p className="lead">
              {name} працює в OSOBLYVA з {m.kind === "manual" ? "ручними техніками масажу та естетикою тіла" : "апаратними методиками та естетикою тіла"} і виконує {ids.length}{" "}
              {plural(ids.length, "процедуру", "процедури", "процедур")} студії: {areas.join(", ")}. Кожен сеанс починається з короткої розмови про ваш запит і самопочуття,
              щоб підібрати техніку, інтенсивність і засоби саме для вас.
            </p>
            {m.facts && (
              <ul className="mp__facts">
                {m.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            )}
            <div className="mp__dirs">
              {dirs.map((d) => <Link key={d.slug} href={`/poslugy#${d.slug}`} className="chip">{d.title}</Link>)}
            </div>
            <div className="row">
              <Link href={`/zapys?m=${m.id}`} className="btn btn--pink">Записатися до {m.gen}</Link>
              <Link href="/spetsialisty" className="link">Усі спеціалісти</Link>
            </div>
          </div>
        </div>

        <section className="sec">
          <header className="shead"><div><h2 className="h-lg">Процедури</h2><p className="shead__p">Ціни за одну процедуру. Натисніть на процедуру, щоб записатися до {m.gen}.</p></div></header>
          <div className="mp__list">
            {dirs.map((d) => (
              <div key={d.slug} className="mp__dir">
                <h3 className="pgroup__t">{d.title}</h3>
                {d.groups.flatMap((g) => g.items).map((s) => (
                  <div key={s.name} className="mp__svc">
                    <span className="mp__n">{s.name}</span>
                    <span className="mp__v">
                      {s.variants.map((v) => (
                        <Link key={v.id} href={`/zapys?s=${v.id}&m=${m.id}`} className="mp__vl">
                          {variantLabel(v) && <i>{variantLabel(v)}</i>}{money(v.price)}
                        </Link>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {others.length > 0 && (
          <section className="sec" style={{ paddingTop: 0 }}>
            <header className="shead"><h2 className="h-md">Інші спеціалісти</h2><Link href="/spetsialisty" className="link">Уся команда</Link></header>
            <div className="mgrid mgrid--rail">{others.map((x) => <MasterCard key={x.id} m={x} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
