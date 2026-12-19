import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { portfolio, services } from "./src/data/content";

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
      const paths = ["", "/about", "/services", "/portfolio", "/pricing", "/estimate", "/contact", "/faq", "/quote", "/privacy", "/terms",
        ...services.map((s) => `/services/${s.slug}`), ...portfolio.map((p) => `/portfolio/${p.slug}`)];
      const day = new Date().toISOString().slice(0, 10);
      if (site) {
        const urls = paths.map((p) => `  <url><loc>${site}${p}</loc><lastmod>${day}</lastmod></url>`).join("\n");
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ""}` });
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
    plugins: [react(), seoFiles(site, env.VITE_GSC_VERIFICATION || "")],
    css: { postcss: { plugins: [tailwindcss(), autoprefixer()] } },
    server: { port: 5173 },
    build: {
      rollupOptions: {
        output: { manualChunks: { vendor: ["react", "react-dom", "react-router-dom"], motion: ["framer-motion"] } },
      },
    },
  };
});
