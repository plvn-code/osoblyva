"use client";

import { useState } from "react";
import { CERT_AMOUNTS } from "@/data/shop";
import { useStore } from "@/lib/store";
import { LogoMark } from "./Logo";

export function CertPicker() {
  const [amount, setAmount] = useState(3000);
  const { add } = useStore();
  const fmt = (n: number) => n.toLocaleString("uk-UA").replace(/ /g, " ");
  return (
    <div className="certs">
      <div className="cert-stage">
        <div className="cert">
          <span className="cert__leaf" aria-hidden />
          <span className="cert__t">Подарунковий<br />сертифікат</span>
          <span className="cert__line"><i /></span>
          <span className="cert__on">на суму</span>
          <span className="cert__sum">{fmt(amount)} UAH</span>
          <LogoMark className="cert__mark" />
        </div>
      </div>
      <div>
        <span className="eyebrow">Оберіть номінал</span>
        <div className="amounts">
          {CERT_AMOUNTS.map((a) => (
            <button key={a} className={`chip${amount === a ? " chip--on" : ""}`} onClick={() => setAmount(a)}>{fmt(a)} ₴</button>
          ))}
        </div>
        <div className="row"><button className="btn btn--dark" onClick={() => add("cert", { amount })}>Додати в кошик · {fmt(amount)} ₴</button></div>
        <p className="note" style={{ marginTop: 18 }}>Сертифікат дає змогу скористатися послугами або придбати товари студії в межах його номіналу за актуальними цінами.</p>
      </div>
    </div>
  );
}
