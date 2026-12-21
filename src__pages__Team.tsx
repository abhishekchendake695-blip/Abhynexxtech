import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { team } from "../data/team";
import { LinkButton, Seo } from "../components/ui";

const base = import.meta.env.BASE_URL;
const chip = "rounded-full border border-slate-200 px-3 py-1 text-xs dark:border-slate-700";

export function Team() {
  return (
    <>
      <Seo title="Our Team" description="Meet the people behind Abhynex Tech in Solapur: skills, projects, education and certifications." />
      <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50/70 to-transparent py-14 dark:border-slate-800 dark:from-indigo-950/30">
        <div className="container-x">
          <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">The people behind Abhynex Tech</h1>
          <p className="mt-4 max-w-2xl text-lg muted">A small team from Solapur and Pandharpur, Maharashtra. We build websites, Android apps and AI software.</p>
          <div className="mt-6 flex flex-wrap gap-3">{team.map((m) => <a key={m.slug} href={`#${m.slug}`} className={chip}>{m.name}</a>)}</div>
        </div>
      </section>

      <div className="container-x space-y-16 py-12">
        {team.map((m) => (
          <article key={m.slug} id={m.slug} className="scroll-mt-24">
            <div className="grid gap-8 md:grid-cols-[320px_1fr]">
              <div>
                <img src={`${base}${m.photo}`} alt={`${m.name}, ${m.role}, Abhynex Tech`} width={900} height={900} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              </div>
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">{m.name}</h2>
                <p className="mt-1 font-medium text-indigo-600 dark:text-indigo-400">{m.role}</p>
                <p className="mt-1 text-sm muted">{m.place}</p>
                <p className="mt-4 max-w-2xl muted">{m.summary}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {m.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                      {l.label}<ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="card md:col-span-2">
                <h3 className="font-semibold">Skills</h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {m.skills.map((g) => (
                    <div key={g.group}>
                      <p className="text-xs uppercase tracking-wide muted">{g.group}</p>
                      <div className="mt-2 flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className={chip}>{i}</span>)}</div>
                    </div>
                  ))}
                </div>
              </div>
              {m.sections.map((s) => (
                <div key={s.title} className="card">
                  <h3 className="font-semibold">{s.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm muted">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
        <div className="card flex flex-wrap items-center justify-between gap-4">
          <p className="font-semibold">Want to work with us?</p>
          <div className="flex flex-wrap gap-3"><LinkButton to="/quote" variant="primary">Get a free quote</LinkButton><Link to="/contact" className="text-sm font-medium underline">Contact us</Link></div>
        </div>
      </div>
    </>
  );
}
