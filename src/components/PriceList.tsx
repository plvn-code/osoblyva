"use client";

import Link from "next/link";
import { useState } from "react";
import type { Group } from "@/lib/services";
import { variantLabel } from "@/lib/services";
import { money } from "@/lib/format";
import { IconChevron } from "./Icons";

/** One direction's groups → accordion rows: name, variants with prices; open → description + «book this» chips. */
export function PriceList({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      {groups.map((g) => (
        <div key={g.key} className="pgroup">
          {groups.length > 1 || g.title !== "" ? <h3 className="pgroup__t">{g.title}</h3> : null}
          {g.items.map((s) => {
            const id = `${g.key}:${s.name}`;
            const isOpen = open === id;
            const hasDesc = s.desc.length > 0;
            return (
              <div key={id} className={`svc${isOpen ? " is-open" : ""}${s.addon ? " svc--addon" : ""}`}>
                <button className="svc__head" onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen}>
                  <span className="svc__name">{s.name}{(hasDesc || !s.addon) && <IconChevron />}</span>
                  <span className="svc__vars">
                    {s.variants.map((v) => (
                      <span key={v.id}>{variantLabel(v) && <i>{variantLabel(v)}</i>}{money(v.price)}</span>
                    ))}
                  </span>
                </button>
                <div className="svc__body">
                  <div>
                    {hasDesc && (
                      <div className="svc__desc">
                        {s.desc.slice(0, 8).map((p, i) => <p key={i}>{p}</p>)}
                      </div>
                    )}
                    <div className="svc__book">
                      {s.variants.map((v) => (
                        <Link key={v.id} href={`/zapys?s=${v.id}`} className="chip" tabIndex={isOpen ? 0 : -1}>
                          Записатися{variantLabel(v) ? ` · ${variantLabel(v)}` : ""} · {money(v.price)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
