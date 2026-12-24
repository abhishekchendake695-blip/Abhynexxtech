import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { team } from "./src/data/team";
import { portfolio, services, plans, faqs, process as steps, stack } from "./src/data/content";
import { places, posts } from "./src/data/seo";
import { industries } from "./src/data/industries";

/** Fills the site address into index.html and emits sitemap.xml and robots.txt into dist/. */
const seoFiles = (site: string, verify: string): Plugin => {
  let base = "/";
  return {
    name: "seo-files",
    configResolved(c) { base = c.base; },
    transformIndexHtml(html) {
      return html.split("__SITE__").join(site).split("__BASE__").join(base)
        .replace("<!--GSC-->", verify ? `<meta name="google-site-verification" content="${verify}" />` : "");
    },
    generateBundle() {
      const paths = ["", "/about", "/team", "/services", "/portfolio", "/pricing", "/estimate", "/find-package", "/contact", "/faq", "/quote", "/privacy", "/terms",
        "/blog", ...team.map((m) => `/team/${m.slug}`), ...services.map((s) => `/services/${s.slug}`), ...portfolio.map((p) => `/portfolio/${p.slug}`),
        ...places.map((p) => `/solapur/${p.slug}`), ...industries.map((p) => `/for/${p.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
      const day = new Date().toISOString().slice(0, 10);
      if (site) {
        const urls = paths.map((p) => `  <url><loc>${site}${p}</loc><lastmod>${day}</lastmod></url>`).join("\n");
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ""}` });
    },
  };
};

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Writes a real HTML file for every page, with the text in it, so crawlers that do not run JavaScript can read the site. */
const prerender = (site: string): Plugin => {
  let base = "/";
  return {
    name: "prerender-lite",
    enforce: "post",
    configResolved(c) { base = c.base; },
    generateBundle(_o, bundle) {
      try {
        const entry: any = bundle["index.html"];
        if (!entry || typeof entry.source !== "string") return;
        const tpl: string = entry.source;
        if (!tpl.includes("<noscript>")) return;
        const link = (path: string, label: string) => `<li><a href="${base}${path.replace(/^\//, "")}">${esc(label)}</a></li>`;
        const nav = `<ul>${[["", "Home"], ["services", "Services"], ["portfolio", "Portfolio"], ["pricing", "Pricing"], ["estimate", "Cost calculator"], ["blog", "Blog"], ["about", "About"], ["team", "Our team"], ["faq", "FAQ"], ["contact", "Contact"], ["quote", "Get a free quote"]].map(([a, b]) => link(a, b)).join("")}</ul>`;
        const list = (a: string[]) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
        const money = (n: number) => "Rs. " + n.toLocaleString("en-IN");
        const faqHtml = faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
        const procHtml = `<h2>How we work</h2>` + steps.map((x) => `<h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>`).join("");
        const svcHtml = `<h2>Services</h2>` + services.map((s) => `<h3><a href="${base}services/${s.slug}">${esc(s.name)}</a></h3><p>${esc(s.summary)} Starting from ${money(s.starting_price)}.</p>`).join("");

        type Page = { path: string; title: string; description: string; h1: string; body: string };
        const pages: Page[] = [];
        const add = (path: string, title: string, description: string, h1: string, body: string) => pages.push({ path, title, description, h1, body });

        add("", "", "", "", "");
        add("services", "Web, App, AI and Business Software Services | Abhynex Tech", "Website development, Android apps, AI and machine learning, business software, education software and e-commerce, built to a fixed scope and price band.", "Services", svcHtml);
        services.forEach((s) => add(`services/${s.slug}`, `${s.name} | Abhynex Tech`, `${s.summary} ${s.description}`, s.name, `<p>${esc(s.description)}</p><p>Starting from ${money(s.starting_price)}.</p><h2>What we build</h2>${list(s.features)}`));
        add("portfolio", "Portfolio: Software Case Studies | Abhynex Tech", "Case studies of websites, Android apps, AI assistants and business software we built.", "Portfolio", portfolio.map((p) => `<h3><a href="${base}portfolio/${p.slug}">${esc(p.title)}</a></h3><p>${esc(p.category)}, ${esc(String(p.year))}. ${esc(p.summary)}</p>`).join(""));
        portfolio.forEach((p) => add(`portfolio/${p.slug}`, `${p.title} | Abhynex Tech`, p.summary, p.title, `<p>${esc(p.category)}, ${esc(String(p.year))}</p><p>${esc(p.description)}</p><p>Built with: ${esc(p.tech.join(", "))}</p>`));
        add("pricing", "Software Development Pricing in India | Abhynex Tech", "Clear starting prices: websites from Rs. 9,999, plus apps and business software. Fixed scope, fixed price band and milestone billing.", "Pricing", plans.map((p) => `<h2>${esc(p.name)}: ${esc(p.price)}</h2><p>${esc(p.desc)}</p>${list(p.features)}`).join(""));
        add("estimate", "Software Cost Calculator | Abhynex Tech", "Pick a service and add-ons to get an instant price range and timeline for your project.", "Software cost calculator", "<p>Choose a service and add-ons such as an admin panel, payments or AI features to see an estimated price range and number of weeks.</p>" + services.map((s) => `<p>${esc(s.name)}: from ${money(s.starting_price)}</p>`).join(""));
        add("faq", "FAQ: Timelines, Pricing and Ownership | Abhynex Tech", "Answers about project timelines, pricing, code ownership, support and how Abhynex works with clients.", "Frequently asked questions", faqHtml);
        add("about", "About Us | Abhynex Tech", "Abhynex is a small software engineering studio with senior engineers only. Fixed scope, written estimates and code that stays in your name.", "About Abhynex", "<p>Abhynex Tech (also written Abhynexx Tech) is a software studio based in Solapur, Maharashtra. We work with clients across Maharashtra and India with fixed scope, written estimates and code that stays in your name.</p>" + procHtml);
        add("team", "Our Team | Abhynex Tech", "Meet the people behind Abhynex Tech in Solapur: skills, projects, education and certifications.", "The people behind Abhynex Tech", team.map((m) => `<h2><a href="${base}team/${m.slug}">${esc(m.name)}</a>, ${esc(m.role)}</h2><p>${esc(m.summary)}</p>`).join(""));
        team.forEach((m) => add(`team/${m.slug}`, `${m.name} | Abhynex Tech`, m.summary, m.name, `<p>${esc(m.role)}, ${esc(m.place)}</p><p>${esc(m.summary)}</p><h2>Skills</h2>` + m.skills.map((g) => `<h3>${esc(g.group)}</h3>${list(g.items)}`).join("") + m.sections.map((s) => `<h2>${esc(s.title)}</h2>${list(s.items)}`).join("")));
        add("contact", "Contact Us | Abhynex Tech", "Tell us about your project or ask a question first. Message Abhynex on WhatsApp or email and get a reply within one business day.", "Contact Abhynex", "<p>Abhynex, Solapur, Maharashtra, India. WhatsApp: +91 96236 16575. Email: abhishekchendake23@gmail.com. We reply within one business day.</p>");
        add("blog", "Blog | Abhynex Tech", "Plain-language guides on website and app costs, and how we build software, from Abhynex in Solapur.", "Blog", posts.map((p) => `<h3><a href="${base}blog/${p.slug}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p>`).join(""));
        posts.forEach((p) => add(`blog/${p.slug}`, `${p.title} | Abhynex Tech`, p.description, p.title,
          p.body.map((b: any) => ("h" in b ? `<h2>${esc(b.h)}</h2>` : "p" in b ? `<p>${esc(b.p)}</p>` : list(b.ul))).join("")));
        places.forEach((p) => add(`solapur/${p.slug}`, `${p.title} | Abhynex Tech`, p.description, p.h1,
          `<p>${esc(p.intro)}</p>${list(p.points)}<h2>Questions</h2>${p.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`));

        industries.forEach((p) => add(`for/${p.slug}`, `${p.title} | Abhynex Tech`, p.description, p.h1,
          `<p>${esc(p.intro)}</p><h2>Problems we solve</h2>${list(p.problems)}<h2>What you get</h2>${list(p.offers)}<h2>Questions</h2>${p.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`));
        add("find-package", "Find Your Package | Abhynex Tech", "Answer four short questions and get a suggested package and starting price for your website, Android app, AI tool or business software.", "Find the right package for your business",
          `<p>Four short questions about your business, what you need, your budget and timing. You get a suggested service and a starting price.</p>${list(industries.map((p) => p.name))}`);

        for (const pg of pages) {
          let html = tpl;
          const url = `${site}/${pg.path}`;
          if (pg.path) {
            html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(pg.title)}</title>`)
              .replace(/(<meta name="description" content=")[^"]*(")/, (_m, a, b) => a + esc(pg.description) + b)
              .replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => a + esc(pg.title) + b)
              .replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => a + esc(pg.description) + b)
              .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_m, a, b) => a + esc(pg.title) + b)
              .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_m, a, b) => a + esc(pg.description) + b);
            if (site) html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (_m, a, b) => a + url + b).replace(/(<meta property="og:url" content=")[^"]*(")/, (_m, a, b) => a + url + b);
          }
          const home = pg.path === "";
          const content = home
            ? `<h1>Abhynex: website, Android app and AI software development</h1><p>Abhynex is a software studio in Solapur, Maharashtra, India. We build websites, Android apps, AI products, business software, education software and e-commerce stores with fixed scope, written estimates and milestone billing.</p>${svcHtml}${procHtml}<h2>Built with</h2>${list(stack as string[])}<h2>Questions</h2>${faqHtml}`
            : `<h1>${esc(pg.h1)}</h1>${pg.body}`;
          const block = `<noscript>${content}<h2>Explore</h2>${nav}<p>Please enable JavaScript to use the interactive parts of this site.</p></noscript>`;
          html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => block);
          if (home) entry.source = html;
          else this.emitFile({ type: "asset", fileName: `${pg.path}/index.html`, source: html });
        }
      } catch (e) {
        this.warn("prerender-lite skipped: " + (e as Error).message);
      }
    },
  };
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Site address: VITE_SITE_URL if set, otherwise the Vercel production address that Vercel provides during the build.
  const site = (env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "")).replace(/\/$/, "");
  return {
    // "/" for Vercel, Netlify, custom domains. "/repo-name/" for a GitHub Pages project site (set by the deploy workflow).
    base: env.VITE_BASE || "/",
    plugins: [react(), seoFiles(site, env.VITE_GSC_VERIFICATION || ""), prerender(site)],
    css: { postcss: { plugins: [tailwindcss(), autoprefixer()] } },
    server: { port: 5173 },
    build: {
      rollupOptions: {
        output: { manualChunks: { vendor: ["react", "react-dom", "react-router-dom"], motion: ["framer-motion"] } },
      },
    },
  };
});
