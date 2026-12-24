import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { services } from "../data/content";
import { industries } from "../data/industries";
import { LinkButton, Seo, WHATSAPP, inr } from "../components/ui";

const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const Head = ({ title, intro }: { title: string; intro?: string }) => (
  <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50/70 to-transparent py-14 dark:border-slate-800 dark:from-indigo-950/30">
    <div className="container-x"><h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1>{intro && <p className="mt-4 max-w-2xl text-lg muted">{intro}</p>}</div>
  </section>
);

export function IndustryPage() {
  const { slug } = useParams();
  const p = industries.find((x) => x.slug === slug);
  if (!p) return <><Seo title="Page not found" description="This page does not exist." noindex /><div className="container-x py-24 text-center"><p className="font-display text-5xl font-bold">404</p><p className="mt-3 muted">This page does not exist.</p><LinkButton to="/" variant="primary" className="mt-6">Go home</LinkButton></div></>;
  const svc = services.find((s) => s.slug === p.service);
  const others = industries.filter((x) => x.slug !== p.slug);
  return (
    <>
      <Seo title={p.title} description={p.description}
        jsonLd={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Head title={p.h1} intro={p.intro} />
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold">Problems we solve</h2>
            <ul className="mt-4 space-y-3">{p.problems.map((t) => <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden />{t}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">What you get</h2>
            <ul className="mt-4 space-y-3">{p.offers.map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />{t}</li>)}</ul>
          </div>
          <div className="card">
            <p className="text-xs muted">NOT SURE WHAT YOU NEED?</p>
            <h2 className="mt-1 text-lg font-semibold">Answer four short questions</h2>
            <p className="mt-1 text-sm muted">We suggest a package and a starting price.</p>
            <LinkButton to="/find-package" className="mt-4">Find my package</LinkButton>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Questions people ask</h2>
            <div className="mt-4 space-y-3">{p.faq.map((f) => <details key={f.q} className="card !p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-sm muted">{f.a}</p></details>)}</div>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Other businesses we build for</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{others.map((o) => <li key={o.slug}><Link className="rounded-full border border-slate-200 px-3.5 py-1.5 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" to={`/for/${o.slug}`}>{o.name}</Link></li>)}</ul>
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            {svc && <><p className="text-xs muted">STARTING FROM</p><p className="mt-1 font-display text-3xl font-bold">{inr(svc.starting_price)}</p><p className="mt-1 text-sm muted">{svc.name}. Final price after a written scope.</p></>}
            <div className="mt-5 flex flex-col gap-2">
              <LinkButton to={`/quote?service=${p.service}`} variant="primary" size="lg" className="w-full">Get a free quote</LinkButton>
              <LinkButton to="/estimate" className="w-full">Estimate your cost</LinkButton>
              {WHATSAPP && <a className="btn w-full" href={wa(`Hi Abhynex Tech, I need a website or software for my business: ${p.name}.`)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />Chat on WhatsApp</a>}
            </div>
            <p className="mt-4 text-xs muted">Based in Solapur, Maharashtra. Working with clients across India.</p>
          </div>
        </aside>
      </section>
    </>
  );
}

// ---- Package finder ----
const BUSINESS = ["Shop or store", "Clinic or doctor", "Coaching class or school", "Startup", "Something else"];
const NEED = ["A website", "An Android app", "An AI tool", "Billing or management software", "Not sure yet"];
const BUDGET = ["Up to ₹10,000", "₹10,000 to ₹50,000", "More than ₹50,000"];
const WHEN = ["As soon as possible", "Within a month", "No hurry"];

function pick(business: number, need: number) {
  if (need === 1) return "android-app-development";
  if (need === 2) return "ai-machine-learning";
  if (need === 3) return business === 2 ? "education-software" : "business-software";
  if (need === 4 && business === 0) return "ecommerce-development";
  return "website-development";
}

export default function FindPackage() {
  const qs = [
    { q: "What kind of business do you have?", o: BUSINESS },
    { q: "What do you need?", o: NEED },
    { q: "What is your budget?", o: BUDGET },
    { q: "When do you need it?", o: WHEN },
  ];
  const [a, setA] = useState<number[]>([]);
  const step = a.length;
  const done = step === qs.length;
  const svc = done ? services.find((s) => s.slug === pick(a[0], a[1])) : undefined;
  const tight = done && svc && a[2] === 0 && svc.starting_price > 10000;
  const msg = done && svc
    ? `Hi Abhynex Tech, I used the package finder. Business: ${BUSINESS[a[0]]}. Need: ${NEED[a[1]]}. Budget: ${BUDGET[a[2]]}. Timing: ${WHEN[a[3]]}. Suggested: ${svc.name}.`
    : "";
  return (
    <>
      <Seo title="Find Your Package" description="Answer four short questions and get a suggested package and starting price for your website, Android app, AI tool or business software. Abhynex Tech, Solapur." />
      <Head title="Find the right package for your business" intro="Four short questions. You get a suggested service and a starting price, and you can send your answers to us on WhatsApp." />
      <section className="container-x max-w-2xl py-12">
        {!done && (
          <div className="card">
            <p className="text-xs muted">QUESTION {step + 1} OF {qs.length}</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-1.5 rounded-full bg-amber-500 transition-all" style={{ width: `${(step / qs.length) * 100}%` }} /></div>
            <h2 className="mt-5 text-xl font-semibold">{qs[step].q}</h2>
            <div className="mt-4 grid gap-2">{qs[step].o.map((t, i) => <button key={t} type="button" className="btn w-full justify-start text-left" onClick={() => setA([...a, i])}>{t}</button>)}</div>
            {step > 0 && <button type="button" className="mt-4 text-sm muted underline" onClick={() => setA(a.slice(0, -1))}>Back</button>}
          </div>
        )}
        {done && svc && (
          <div className="card">
            <p className="text-xs muted">SUGGESTED FOR YOU</p>
            <h2 className="mt-1 text-2xl font-bold">{svc.name}</h2>
            <p className="mt-1 font-display text-3xl font-bold">From {inr(svc.starting_price)}</p>
            <p className="mt-3 muted">{svc.summary}</p>
            {tight && <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm dark:border-amber-700 dark:bg-amber-950/30">The starting price is above your budget. We can talk about a smaller first version, or you can begin with a simple website and add this later.</p>}
            <p className="mt-3 text-sm muted">This is a starting price. The final price comes after a written scope.</p>
            <div className="mt-5 flex flex-col gap-2">
              {WHATSAPP && <a className="btn btn-primary w-full" href={wa(msg)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />Send my answers on WhatsApp</a>}
              <LinkButton to={`/quote?service=${svc.slug}`} className="w-full">Get a free quote</LinkButton>
              <LinkButton to="/estimate" className="w-full">Estimate your cost</LinkButton>
            </div>
            <button type="button" className="mt-4 text-sm muted underline" onClick={() => setA([])}>Start again</button>
          </div>
        )}
        <div className="mt-10">
          <h2 className="text-lg font-semibold">Pages for your kind of business</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{industries.map((o) => <li key={o.slug}><Link className="rounded-full border border-slate-200 px-3.5 py-1.5 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" to={`/for/${o.slug}`}>{o.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
