import { Check, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { portfolio, services } from "../data/content";
import { places, posts, type Block } from "../data/seo";
import { LinkButton, Seo, WHATSAPP, inr } from "../components/ui";

const Head = ({ title, intro }: { title: string; intro?: string }) => (
  <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50/70 to-transparent py-14 dark:border-slate-800 dark:from-indigo-950/30">
    <div className="container-x"><h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1>{intro && <p className="mt-4 max-w-2xl text-lg muted">{intro}</p>}</div>
  </section>
);

const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export function LocalPage() {
  const { slug } = useParams();
  const p = places.find((x) => x.slug === slug);
  if (!p) return <><Seo title="Page not found" description="This page does not exist." noindex /><div className="container-x py-24 text-center"><p className="font-display text-5xl font-bold">404</p><p className="mt-3 muted">This page does not exist.</p><LinkButton to="/" variant="primary" className="mt-6">Go home</LinkButton></div></>;
  const svc = services.find((s) => s.slug === p.service);
  const work = portfolio.find((w) => w.slug === p.portfolio);
  const others = places.filter((x) => x.slug !== p.slug);
  return (
    <>
      <Seo title={p.title} description={p.description}
        jsonLd={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Head title={p.h1} intro={p.intro} />
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold">What you get</h2>
            <ul className="mt-4 space-y-3">{p.points.map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />{t}</li>)}</ul>
          </div>
          {work && (
            <div className="card">
              <p className="text-xs muted">RELATED WORK</p>
              <h2 className="mt-1 text-lg font-semibold">{work.title}</h2>
              <p className="mt-1 text-sm muted">{work.summary}</p>
              <LinkButton to={`/portfolio/${work.slug}`} className="mt-4">See the case study</LinkButton>
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold">Questions people ask</h2>
            <div className="mt-4 space-y-3">{p.faq.map((f) => <details key={f.q} className="card !p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-sm muted">{f.a}</p></details>)}</div>
          </div>
          <div>
            <h2 className="text-lg font-semibold">More from Abhynex in Solapur</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{others.map((o) => <li key={o.slug}><Link className="rounded-full border border-slate-200 px-3.5 py-1.5 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" to={`/solapur/${o.slug}`}>{o.title}</Link></li>)}</ul>
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            {svc && <><p className="text-xs muted">STARTING FROM</p><p className="mt-1 font-display text-3xl font-bold">{inr(svc.starting_price)}</p><p className="mt-1 text-sm muted">{svc.name}. Final price after a written scope.</p></>}
            <div className="mt-5 flex flex-col gap-2">
              <LinkButton to={`/quote?service=${p.service}`} variant="primary" size="lg" className="w-full">Get a free quote</LinkButton>
              <LinkButton to="/estimate" className="w-full">Estimate your cost</LinkButton>
              {WHATSAPP && <a className="btn w-full" href={wa(`Hi Abhynex, I am interested in: ${p.title}.`)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />Chat on WhatsApp</a>}
            </div>
            <p className="mt-4 text-xs muted">Based in Solapur, Maharashtra. Working with clients across India.</p>
          </div>
        </aside>
      </section>
    </>
  );
}

const Body = ({ blocks }: { blocks: Block[] }) => (
  <div className="max-w-3xl space-y-4 text-base leading-7">
    {blocks.map((b, i) =>
      "h" in b ? <h2 key={i} className="pt-4 text-xl font-semibold">{b.h}</h2>
      : "p" in b ? <p key={i}>{b.p}</p>
      : <ul key={i} className="list-disc space-y-2 pl-6">{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>)}
  </div>
);

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export function BlogIndex() {
  return (
    <>
      <Seo title="Blog: Website and App Costs, Explained" description="Plain answers about website cost, Android app cost and building AI assistants, from Abhynex, a software studio in Solapur, Maharashtra." />
      <Head title="Blog" intro="Plain answers about what websites, apps and AI assistants cost and how they are built." />
      <section className="container-x grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="card block h-full transition hover:-translate-y-0.5">
            <p className="text-xs muted">{fmt(p.date)} · {p.read}</p>
            <h2 className="mt-2 text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm muted">{p.description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  if (!p) return <><Seo title="Page not found" description="This page does not exist." noindex /><div className="container-x py-24 text-center"><p className="font-display text-5xl font-bold">404</p><p className="mt-3 muted">This article does not exist.</p><LinkButton to="/blog" variant="primary" className="mt-6">All articles</LinkButton></div></>;
  const more = posts.filter((x) => x.slug !== p.slug);
  return (
    <>
      <Seo title={p.title} description={p.description}
        jsonLd={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, inLanguage: "en-IN",
          author: { "@type": "Organization", name: "Abhynex" },
          publisher: { "@type": "Organization", name: "Abhynex" }, mainEntityOfPage: location.origin + location.pathname }} />
      <Head title={p.title} intro={`By Abhynex, Solapur. ${fmt(p.date)} · ${p.read}`} />
      <article className="container-x py-12">
        <Body blocks={p.body} />
        <div className="card mt-10 max-w-3xl">
          <h2 className="text-lg font-semibold">Want a number for your own project?</h2>
          <p className="mt-1 text-sm muted">Pick the project type and features and get an instant range. The exact price comes in writing after a short call.</p>
          <div className="mt-4 flex flex-wrap gap-2"><LinkButton to="/estimate" variant="primary">Open the cost calculator</LinkButton><LinkButton to="/quote">Get a free quote</LinkButton></div>
        </div>
        <h2 className="mt-12 text-lg font-semibold">More articles</h2>
        <ul className="mt-3 space-y-2">{more.map((m) => <li key={m.slug}><Link className="underline underline-offset-4" to={`/blog/${m.slug}`}>{m.title}</Link></li>)}</ul>
      </article>
    </>
  );
}
