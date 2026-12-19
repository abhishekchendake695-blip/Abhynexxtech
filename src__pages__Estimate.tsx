import { Check, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { services } from "../data/content";
import { LinkButton, Seo, WHATSAPP, cx, inr } from "../components/ui";

const ADDONS = [
  { id: "pages", label: "Extra pages or screens (up to 5 more)", price: 5000 },
  { id: "login", label: "User accounts and login", price: 10000 },
  { id: "admin", label: "Admin panel", price: 15000 },
  { id: "pay", label: "Online payments (UPI, Razorpay)", price: 8000 },
  { id: "notify", label: "WhatsApp, SMS or email alerts", price: 6000 },
  { id: "lang", label: "Two languages (English + Marathi or Hindi)", price: 6000 },
  { id: "ai", label: "AI feature (chat, search or automation)", price: 25000 },
  { id: "seo", label: "SEO setup and analytics", price: 4000 },
  { id: "support", label: "3 months of support after launch", price: 5000 },
] as const;

const BASE_WEEKS: Record<string, number> = {
  "website-development": 2, "ecommerce-development": 4, "ai-machine-learning": 5,
  "android-app-development": 6, "education-software": 7, "business-software": 8,
};
const round = (n: number) => Math.round(n / 1000) * 1000;

export default function Estimate() {
  const [slug, setSlug] = useState(services[0].slug);
  const [picked, setPicked] = useState<string[]>([]);
  const svc = services.find((s) => s.slug === slug) ?? services[0];
  const chosen = ADDONS.filter((a) => picked.includes(a.id));

  const r = useMemo(() => {
    const total = svc.starting_price + chosen.reduce((s, a) => s + a.price, 0);
    const weeks = (BASE_WEEKS[svc.slug] ?? 4) + Math.ceil(chosen.length * 0.7);
    return { low: round(total), high: round(total * 1.4), w1: weeks, w2: weeks + Math.max(2, Math.round(weeks * 0.4)) };
  }, [svc, chosen]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const text = `Hi Abhynex, I used the cost calculator.\nProject: ${svc.name}\nExtras: ${chosen.length ? chosen.map((a) => a.label).join(", ") : "none"}\nEstimate: ${inr(r.low)} to ${inr(r.high)}\nI would like an exact quote.`;

  return (
    <>
      <Seo title="Website and App Cost Calculator" description="Pick a project type and the features you need to see an indicative price range and timeline for your website, app or software." />
      <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50/70 to-transparent py-14 dark:border-slate-800 dark:from-indigo-950/30">
        <div className="container-x"><h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">What will your project cost?</h1>
          <p className="mt-4 max-w-2xl text-lg muted">Choose the project type and the features you need. You get an indicative range straight away. The exact price comes in writing after a short call.</p></div>
      </section>
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold">1. Project type</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Project type">
              {services.map((s) => (
                <label key={s.slug} className={cx("flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-sm", slug === s.slug ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40" : "border-slate-200 dark:border-slate-700")}>
                  <span className="flex items-center gap-3"><input type="radio" name="svc" checked={slug === s.slug} onChange={() => setSlug(s.slug)} />{s.name}</span>
                  <span className="muted">from {inr(s.starting_price)}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold">2. Features you need</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {ADDONS.map((a) => (
                <label key={a.id} className={cx("flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-sm", picked.includes(a.id) ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40" : "border-slate-200 dark:border-slate-700")}>
                  <span className="flex items-center gap-3"><input type="checkbox" checked={picked.includes(a.id)} onChange={() => toggle(a.id)} />{a.label}</span>
                  <span className="shrink-0 muted">+{inr(a.price)}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            <p className="text-xs muted">INDICATIVE RANGE</p>
            <p className="mt-1 font-display text-3xl font-bold">{inr(r.low)} – {inr(r.high)}</p>
            <p className="mt-2 text-sm muted">Timeline: about {r.w1}–{r.w2} weeks</p>
            <ul className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />{svc.name}</li>
              {chosen.map((a) => <li key={a.id} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />{a.label}</li>)}
            </ul>
            <div className="mt-5 flex flex-col gap-2">
              <LinkButton to={`/quote?service=${svc.slug}`} variant="primary" size="lg" className="w-full">Get the exact quote</LinkButton>
              {WHATSAPP && <a className="btn w-full" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />Send this on WhatsApp</a>}
            </div>
            <p className="mt-4 text-xs muted">This is a guide, not an offer. The final price depends on the scope we agree in writing.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
