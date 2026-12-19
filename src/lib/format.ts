export const money = (n: number) => `${n.toLocaleString("uk-UA").replace(/ /g, " ")} ₴`;

export function plural(n: number, one: string, few: string, many: string) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

export const durText = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} год${min % 60 ? ` ${min % 60} хв` : ""}` : `${min} хв`);
