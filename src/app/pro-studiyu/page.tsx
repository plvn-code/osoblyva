import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TEAM } from "@/data/team";
import { MasterCard } from "@/components/MasterCard";

export const metadata: Metadata = { title: "Про студію", description: "OSOBLYVA — студія масажу та естетики тіла у Дніпрі: команда, підхід, рекомендації перед візитом, OSOBLYVA Community." };

export default function Page() {
  return (
    <>
      <section className="about-hero">
        <Image src="/media/lounge.jpg" alt="Лаунж студії OSOBLYVA" fill priority sizes="100vw" />
        <div>
          <span className="eyebrow">Про студію</span>
          <h1 className="h-xl" style={{ marginTop: 16 }}>OSOBLYVA</h1>
          <p className="script">more than self-care</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap wrap--narrow center" data-reveal>
          <h2 className="h-lg">Результат, який видно</h2>
          <p className="lead" style={{ marginTop: 24 }}>
            Osoblyva — це місце, де тіло стає кращим, а жінка відчуває себе особливою. Ми спеціалізуємось на корекції фігури, апаратних і ручних техніках масажу,
            естетиці тіла та ритуалах догляду. Це про результат, який видно. Про підхід, який відчувається. Про сервіс, який хочеться повертати у своє життя знову і знову.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap values">
          <div data-reveal><h3>Індивідуальний протокол</h3><p>Процедури підбираємо під ваш запит: комбінуємо ручні та апаратні техніки, обгортання й домашній догляд — так результат стає системним.</p></div>
          <div data-reveal><h3>Бренди, які знаємо зсередини</h3><p>Comfort Zone, AROSHA, Styx, Bruno Vassari, La Sultane de Saba. Наші спеціалісти навчалися у Comfort Zone Village в Пармі та на фабриці AROSHA в Італії.</p></div>
          <div data-reveal><h3>Сервіс у деталях</h3><p>Ми створюємо простір, у якому турбота відчувається в кожній деталі. Від підготовки кабінету до чашки чаю після процедури — усе продумано для вашого комфорту, відпочинку та можливості присвятити час собі.</p></div>
        </div>
      </section>

      <section className="sec space" id="komanda">
        <div className="wrap">
          <header className="shead">
            <div>
              <h2 className="h-lg">Команда</h2>
              <p className="shead__p">Команда професіоналів, які поєднують глибокі знання анатомії, сучасні методики ручного й апаратного масажу, естетики тіла та остеопатичний підхід. Нас об’єднують високі стандарти роботи, постійний професійний розвиток та індивідуальний підхід до кожної клієнтки.</p>
            </div>
            <Link href="/spetsialisty" className="link">Про кожного спеціаліста</Link>
          </header>
          <div className="mgrid mgrid--5">
            {TEAM.map((m) => <MasterCard key={m.id} m={m} sizes="(max-width: 700px) 50vw, 20vw" />)}
          </div>
        </div>
      </section>

      <section className="sec" id="community">
        <div className="wrap split">
          <div className="split__img" data-reveal><Image src="/media/teagirl.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
          <div className="split__txt" data-reveal>
            <span className="eyebrow">Привілей бути особливою</span>
            <h2 className="h-lg">OSOBLYVA Community</h2>
            <p className="lead">Наше закрите жіноче ком’юніті — особлива форма вдячності за вашу довіру.</p>
            <p className="lead">Ексклюзивні привілеї, персональні подарунки, приватні заходи та можливість розділяти особливі моменти в колі однодумців.</p>
            <p className="lead">Членство в OSOBLYVA Community відкривається автоматично, коли загальна сума ваших відвідувань і покупок у студії досягає 50 000 ₴.</p>
            <div className="row"><a href="https://www.instagram.com/stories/highlights/18108176338988201/" target="_blank" rel="noopener noreferrer" className="link">Деталі в Instagram</a></div>
          </div>
        </div>
      </section>

      <section className="sec rules" id="pravyla">
        <div className="wrap rules__in">
          <span className="eyebrow">Для вашого комфорту</span>
          <h2 className="h-lg" style={{ marginTop: 14 }}>Рекомендації перед візитом</h2>
          <ul>
            <li>Для комфортного самопочуття рекомендуємо утриматися від щільного прийому їжі за годину до процедури.</li>
            <li>Радимо приходити за 5–10 хвилин до початку сеансу, щоб без поспіху налаштуватися на відпочинок. У разі запізнення тривалість процедури може бути скорочена.</li>
            <li>Якщо ви маєте особливості стану здоров’я або сумніваєтеся, чи підходить вам обрана процедура, зверніться до адміністратора. Ми з радістю проконсультуємо вас та за потреби порекомендуємо узгодити процедуру з лікарем.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
