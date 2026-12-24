"use client";

import Image from "next/image";
import { useState } from "react";
import type { Variant } from "@/lib/catalog";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";

/** Product gallery + variant (shade / size) picker + add to bag. */
export function ProductView({ slug, name, gallery, price, size, variants, initial, children, after }: {
  slug: string; name: string; gallery: string[]; price: number; size: string; variants: Variant[]; initial?: string; children: React.ReactNode; after?: React.ReactNode;
}) {
  const { add } = useStore();
  const [vk, setVk] = useState(variants.find((v) => v.key === initial)?.key ?? variants[0]?.key);
  const v = variants.find((x) => x.key === vk);
  const [shot, setShot] = useState(0);
  const images = v && v.img && v.img !== gallery[0] ? [v.img, ...gallery] : gallery;
  const sizeLabel = v?.size || size;
  const flavour = variants.some((x) => /банан|шоколад|полуниц/i.test(x.label));
  const format = variants.some((x) => /запаск/i.test(x.label));
  const shade = !flavour && !format && variants.some((x) => x.label && !/^\d/.test(x.label));
  return (
    <div className="pp">
      <div className="pp__gal">
        <div className="pp__img"><Image key={images[Math.min(shot, images.length - 1)]} src={images[Math.min(shot, images.length - 1)]} alt={name} fill priority sizes="(max-width: 860px) 100vw, 55vw" /></div>
        {images.length > 1 && (
          <div className="pp__thumbs">
            {images.map((src, i) => (
              <button key={src} className={i === shot ? "is-on" : undefined} onClick={() => setShot(i)} aria-label={`Фото ${i + 1}`}>
                <Image src={src} alt="" fill sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="pp__txt">
        {children}
        <p className="pp__price">{money(v ? v.price : price)}{sizeLabel && <span> · {sizeLabel}</span>}</p>
        {variants.length > 0 && (
          <div className="pp__vars">
            <span className="pp__vt">{flavour ? "Смак" : format ? "Формат" : shade ? "Відтінок" : variants.some((x) => /пар|шт/.test(x.label)) ? "Кількість" : "Обʼєм"}{v?.label && (shade || flavour) ? `: ${v.label}` : ""}</span>
            <div className="seg">
              {variants.map((x) => (
                <button key={x.key} className={`chip${x.key === vk ? " chip--on" : ""}`} onClick={() => { setVk(x.key); setShot(0); }}>{x.label || x.size}</button>
              ))}
            </div>
          </div>
        )}
        <div className="pp__acts"><button className="btn btn--dark" onClick={() => add(slug, v ? { variant: v.key } : {})}>Додати в кошик</button></div>
        <p className="note" style={{ marginTop: 14 }}>Самовивіз зі студії або доставка Новою Поштою по Україні. Будь-яку позицію бренду замовимо для вас.</p>
        {after}
      </div>
    </div>
  );
}
