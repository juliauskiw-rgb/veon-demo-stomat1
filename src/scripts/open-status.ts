// «Відкрито зараз / Зачинено, відкриємось …» from the clinic hours (C-004), in Kyiv time.
// Without JS the static hours stay on the page.
import { hours } from "../data/clinic";

const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const short = (t: string) => t.replace(/^0/, "");
const dayNames = ["у неділю", "у понеділок", "у вівторок", "у середу", "у четвер", "у п'ятницю", "у суботу"];

function kyivNow(): { day: number; min: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

function status(): { open: boolean; text: string; day: number } {
  const { day, min } = kyivNow();
  const today = hours.find((h) => h.day === day);
  if (today?.open && today.close && min >= toMin(today.open) && min < toMin(today.close)) {
    return { open: true, text: `Відкрито зараз, до ${short(today.close)}`, day };
  }
  if (today?.open && min < toMin(today.open)) return { open: false, text: `Зачинено, відкриємось сьогодні о ${short(today.open)}`, day };
  for (let i = 1; i <= 7; i += 1) {
    const d = (day + i) % 7;
    const h = hours.find((x) => x.day === d);
    if (h?.open) return { open: false, text: `Зачинено, відкриємось ${i === 1 ? "завтра" : dayNames[d]} о ${short(h.open)}`, day };
  }
  return { open: false, text: "", day };
}

function apply() {
  const s = status();
  document.querySelectorAll<HTMLElement>("[data-open-status]").forEach((el) => {
    if (!s.text) return;
    el.textContent = s.text;
    el.classList.toggle("is-open", s.open);
  });
  document.querySelectorAll<HTMLElement>("[data-day]").forEach((row) => {
    const today = Number(row.dataset.day) === s.day;
    row.classList.toggle("is-today", today);
    if (today) row.setAttribute("aria-current", "date"); else row.removeAttribute("aria-current");
  });
}

apply();
setInterval(apply, 60_000);
