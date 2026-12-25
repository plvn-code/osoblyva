import type { Metadata } from "next";
import { MasterCard } from "@/components/MasterCard";
import { TEAM } from "@/data/team";

export const metadata: Metadata = {
  title: "Спеціалісти",
  description: "Команда OSOBLYVA: спеціалісти ручного та апаратного масажу, естетики тіла та остеопатичного підходу. Оберіть свого спеціаліста та запишіться онлайн.",
};

const GROUPS = [
  { kind: "manual" as const, title: "Ручний масаж", lead: "Глибока робота з тілом руками: релакс, лімфодренаж, спортивний, антицелюлітний масаж, тейпування. З остеопатичним підходом працюють Світлана Оленіна та Ольга Федюніна. Процедури кожного спеціаліста — на його сторінці." },
  { kind: "device" as const, title: "Апаратні методики та естетика тіла", lead: "Starvac, Endospheres Therapy, пресотерапія LX9 max, обгортання AROSHA, Styx, Bruno Vassari та догляди Comfort Zone." },
];

export default function Page() {
  return (
    <>
      <header className="phead wrap wrap--narrow">
        <span className="eyebrow">Команда OSOBLYVA</span>
        <h1 className="h-xl">Спеціалісти</h1>
        <p className="lead">
          Ми ретельно добираємо спеціалістів та приділяємо особливу увагу їхньому професійному розвитку. Наші спеціалісти регулярно проходять навчання
          та підвищують свою кваліфікацію, зокрема безпосередньо на виробництвах косметичних брендів, з якими ми працюємо, — у Comfort Zone Village
          у Пармі та на фабриці AROSHA у Бергамо, Італія. Оберіть спеціаліста, щоб побачити процедури, які вона виконує, і записатися саме до неї.
        </p>
      </header>
      {GROUPS.map((g) => (
        <section key={g.kind} className="sec sec--tight" style={{ paddingBottom: "clamp(40px, 6vw, 88px)" }}>
          <div className="wrap">
            <header className="shead">
              <div>
                <h2 className="h-md">{g.title}</h2>
                <p className="shead__p">{g.lead}</p>
              </div>
            </header>
            <div className="mgrid mgrid--5">
              {TEAM.filter((m) => m.kind === g.kind).map((m) => <MasterCard key={m.id} m={m} sizes="(max-width: 700px) 50vw, 20vw" />)}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
