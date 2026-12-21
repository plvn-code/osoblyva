import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { LogoMark } from "@/components/Logo";
import { IconArrow } from "@/components/Icons";
import { PRODUCTS, BRANDS } from "@/data/products";
import { TEAM } from "@/data/team";
import { DIRECTIONS, DIR_META, minPrice } from "@/lib/services";
import { money } from "@/lib/format";
import { site } from "@/lib/site";

const SHOP = ["cz-sublime-serum", "cz-thermo-cream", "lsds-body-milk-rose", "cz-tranq-candle", "cz-hydra-sorbet", "lsds-edp-rose", "cz-dry-brush", "emi-clip-pink"]
  .map((s) => PRODUCTS.find((p) => p.slug === s)!)
  .filter(Boolean);

export default function Home() {
  return (
    <>
      <Hero />

      <section className="sec intro" data-reveal>
        <div className="wrap wrap--narrow center">
          <span className="eyebrow">OSOBLYVA massage &amp; spa studio</span>
          <h1 className="h-xl">Місце, де тіло стає кращим</h1>
          <p className="script">а жінка відчуває себе особливою</p>
          <p className="lead">
            Ми спеціалізуємось на корекції фігури, апаратних і ручних техніках масажу, естетиці тіла та ритуалах догляду.
            У нас поєднуються професіоналізм, комфорт і тепла турбота — про результат, який видно, і сервіс, до якого хочеться повертатися.
          </p>
          <p className="facts">
            <span>Авторські техніки масажу</span>
            <span>Результат уже після першого сеансу</span>
            <span>Понад 6000 задоволених гостей</span>
          </p>
        </div>
      </section>

      <section className="sec sec--tight" id="poslugy">
        <div className="wrap">
          <header className="shead" data-reveal>
            <h2 className="h-lg">Послуги</h2>
            <Link href="/poslugy" className="link">Усі послуги та ціни</Link>
          </header>
          <div className="dirs rail-m">
            {DIRECTIONS.map((d, i) => {
              const m = DIR_META[d.slug];
              return (
                <Link key={d.slug} href={`/poslugy#${d.slug}`} className="dir" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="dir__img">
                    <Image src={m.photo} alt="" fill sizes="(max-width: 860px) 72vw, 20vw" />
                  </span>
                  <span className="dir__t">{d.title}</span>
                  <span className="dir__s">{m.short}</span>
                  <span className="dir__p">від {money(minPrice(d))}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec book-band">
        <div className="wrap split">
          <div className="split__img" data-reveal>
            <Image src="/media/room.jpg" alt="Кабінет студії OSOBLYVA" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
          <div className="split__txt" data-reveal>
            <span className="eyebrow">Онлайн-запис 24/7</span>
            <h2 className="h-lg">Запис за хвилину</h2>
            <ul className="steps">
              <li><b>Процедура</b><span>80+ послуг з цінами та тривалістю</span></li>
              <li><b>Майстер</b><span>конкретний спеціаліст або будь-хто вільний</span></li>
              <li><b>День і час</b><span>щодня з 9:00 до 20:00</span></li>
              <li><b>Підтвердження</b><span>адміністратор зв’яжеться з вами</span></li>
            </ul>
            <div className="row">
              <Link href="/zapys" className="btn btn--pink">Записатися онлайн</Link>
              <a href={site.phoneHref} className="link">{site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <header className="shead" data-reveal>
            <div>
              <h2 className="h-lg">Домашній догляд</h2>
              <p className="shead__p">Засоби, з якими працюють наші майстри, — для ваших ритуалів удома.</p>
            </div>
            <Link href="/magazyn" className="link">Перейти до магазину</Link>
          </header>
          <div className="pgrid pgrid--rail">
            {SHOP.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
          <p className="brands" data-reveal>{BRANDS.join("   ·   ")}   ·   AROSHA   ·   Styx   ·   Bruno Vassari</p>
        </div>
      </section>

      <section className="sec cert-band">
        <div className="wrap split split--rev">
          <div className="cert-stage" data-reveal>
            <div className="cert">
              <span className="cert__leaf" aria-hidden />
              <span className="cert__t">Подарунковий<br />сертифікат</span>
              <span className="cert__line"><i /></span>
              <span className="cert__on">на суму</span>
              <span className="cert__sum">5 000 UAH</span>
              <LogoMark className="cert__mark" />
            </div>
          </div>
          <div className="split__txt" data-reveal>
            <span className="eyebrow">Подарунок, який відчувається</span>
            <h2 className="h-lg">Подарункові сертифікати</h2>
            <p className="lead">
              На будь-яку суму від 1 000 до 15 000 ₴ або на конкретну процедуру. Даруйте не річ — а стан: час для себе, тишу й турботу.
              Сертифікат можна забрати в студії або отримати Новою Поштою.
            </p>
            <div className="row">
              <Link href="/sertyfikaty" className="btn btn--dark">Обрати сертифікат</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <header className="shead" data-reveal>
            <div>
              <h2 className="h-lg">Команда</h2>
              <p className="shead__p">Майстри з медичною освітою та роками практики. Навчаються у брендів — у Comfort Zone Village в Пармі та на фабриці AROSHA в Італії.</p>
            </div>
            <Link href="/spetsialisty" className="link">Усі спеціалісти</Link>
          </header>
          <div className="team rail">
            {TEAM.map((m) => (
              <Link key={m.id} href={`/spetsialisty/${m.slug}`} className="tm">
                <span className="tm__img"><Image src={m.photo} alt={m.name} fill sizes="(max-width: 860px) 58vw, 18vw" /></span>
                <span className="tm__cap">
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec space">
        <div className="wrap space__in">
          <div className="space__txt" data-reveal>
            <span className="eyebrow">Простір</span>
            <h2 className="h-lg">Десятки деталей</h2>
            <p className="lead">
              Чисті халати, свіжі рушники, підготовлений кабінет після кожного гостя, трав’яний чай після процедури. У студії повний день працює господиня,
              яка дбає про простір, чистоту й атмосферу. Сервіс — це все, що ви відчуваєте до, під час і після процедури.
            </p>
            <div className="community">
              <span className="eyebrow">OSOBLYVA Community</span>
              <p>Коли загальна сума ваших відвідувань і покупок у студії досягає 50 000 ₴, ви автоматично стаєте частиною спільноти: особливі привілеї, подарунки, закриті події та нові знайомства.</p>
              <Link href="/pro-studiyu#community" className="link">Детальніше</Link>
            </div>
          </div>
          <div className="space__pics">
            <span className="space__a" data-reveal><Image src="/media/sign.jpg" alt="Вивіска OSOBLYVA" fill sizes="(max-width: 860px) 60vw, 26vw" /></span>
            <span className="space__b" data-reveal><Image src="/media/tea.jpg" alt="Чай після процедури у лаунжі" fill sizes="(max-width: 860px) 45vw, 20vw" /></span>
            <span className="space__c" data-reveal><Image src="/media/towels.jpg" alt="Свіжі рушники" fill sizes="(max-width: 860px) 45vw, 18vw" /></span>
          </div>
        </div>
      </section>

      <section className="sec visit">
        <div className="wrap visit__in" data-reveal>
          <div>
            <span className="eyebrow">Чекаємо на вас</span>
            <h2 className="h-lg">{site.city}</h2>
            <p className="visit__addr">{site.address}<br /><span>{site.addressNote}</span></p>
          </div>
          <dl className="visit__dl">
            <div><dt>Графік</dt><dd>{site.hours}</dd></div>
            <div><dt>Телефон</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Instagram</dt><dd><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></dd></div>
          </dl>
          <div className="visit__cta">
            <Link href="/zapys" className="btn btn--pink">Записатися</Link>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="link">Маршрут на мапі <IconArrow className="ic" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
