import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../../contexts/AppContext";
import { services } from "../../data/content";
import { places } from "../../data/seo";
import { LinkButton, SITE_EMAIL, ServiceGlyph, WHATSAPP, cx } from "../ui";

const NAV = [["/", "Home"], ["/services", "Services"], ["/portfolio", "Portfolio"], ["/pricing", "Pricing"], ["/find-package", "Find your package"], ["/blog", "Blog"], ["/about", "About"], ["/team", "Team"], ["/contact", "Contact"]] as const;

/** Abhynex mark: an "A" made of two halves that part and close again, with an arc that circles it without stopping. */
function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  const id = "lg" + useId().replace(/[^a-zA-Z0-9]/g, "");
  let still = false;
  try { still = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { /* no matchMedia */ }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role="img" aria-label="Abhynex logo">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="64" y2="0">
          <stop offset="0" stopColor="#eab308" /><stop offset=".38" stopColor="#facc15" /><stop offset=".5" stopColor="#fffbd1" /><stop offset=".62" stopColor="#facc15" /><stop offset="1" stopColor="#eab308" />
          {!still && <animateTransform attributeName="gradientTransform" type="translate" values="-64 0;64 0;64 0" keyTimes="0;0.6;1" dur="4s" repeatCount="indefinite" />}
        </linearGradient>
      </defs>
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="14.5" fill="#0b0b0c" stroke="#facc15" strokeOpacity=".3" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="27" fill="none" strokeWidth="1.4" stroke="#facc15" strokeOpacity=".25" />
      <circle cx="32" cy="32" r="27" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="46 124" stroke="#facc15">
        {!still && <animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="5s" repeatCount="indefinite" />}
      </circle>
      {/* The A is two halves that slide apart and close again, forever. */}
      <path fill={`url(#${id})`} d="M32 14 L15.5 49 H22.8 L25.6 42.4 H32 V35.8 H28.2 L32 26.4 Z">
        {!still && <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-4 3;-4 3;0 0;0 0" keyTimes="0;0.4;0.55;0.7;0.85;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1" dur="4s" repeatCount="indefinite" />}
      </path>
      <path fill={`url(#${id})`} d="M32 14 L48.5 49 H41.2 L38.4 42.4 H32 V35.8 H35.8 L32 26.4 Z">
        {!still && <animateTransform attributeName="transform" type="translate" values="0 0;0 0;4 -3;4 -3;0 0;0 0" keyTimes="0;0.4;0.55;0.7;0.85;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1" dur="4s" repeatCount="indefinite" />}
      </path>
    </svg>
  );
}

const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
);
const GmailIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
    <path fill="#4285F4" d="M1.636 21H5.455V11.73L0 7.64v11.727C0 20.268.732 21 1.636 21Z" />
    <path fill="#34A853" d="M18.545 21h3.819C23.268 21 24 20.268 24 19.364V7.64l-5.455 4.09Z" />
    <path fill="#FBBC04" d="M18.545 4.64v7.09L24 7.64V5.457c0-2.023-2.309-3.178-3.927-1.964Z" />
    <path fill="#EA4335" d="M5.455 11.73V4.64L12 9.548l6.545-4.909v7.09L12 16.64Z" />
    <path fill="#C5221F" d="M0 5.457V7.64l5.455 4.09V4.64L3.927 3.493C2.309 2.28 0 3.434 0 5.457Z" />
  </svg>
);

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 font-display font-bold" aria-label="Abhynex home">
    <LogoMark size={38} />
    <span className="text-lg leading-none">Abhynex</span>
  </Link>
);

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const [splash, setSplash] = useState(() => { try { return !sessionStorage.getItem("abhynex-splash") && !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } });
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (!splash) return;
    try { sessionStorage.setItem("abhynex-splash", "1"); } catch { /* storage unavailable */ }
    const T = 1700, t0 = Date.now();
    document.documentElement.classList.add("sp-lock");
    const iv = setInterval(() => setPct(Math.round(Math.min(1, (Date.now() - t0) / T) * 100)), 40);
    const t1 = setTimeout(() => setOut(true), T + 200);
    const t2 = setTimeout(() => { setSplash(false); document.documentElement.classList.remove("sp-lock"); }, T + 800);
    return () => { clearInterval(iv); clearTimeout(t1); clearTimeout(t2); document.documentElement.classList.remove("sp-lock"); };
  }, [splash]);

  // Mobile menu: close on Escape or outside click
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // pointerdown (not click): the button icon is swapped on open, so a click target would already be detached.
    const away = (e: Event) => { const t = e.target; if (!(t instanceof Element) || !t.closest("#mp, #mm")) setOpen(false); };
    document.addEventListener("keydown", esc); document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("pointerdown", away); };
  }, [open]);

  const showBar = !["/quote", "/contact", "/estimate"].includes(pathname);
  const link = ({ isActive }: { isActive: boolean }) => cx("rounded-lg px-3 py-2 text-sm font-medium", isActive ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300" : "muted hover:text-slate-900 dark:hover:text-white");

  return (
    <div className={cx("flex min-h-screen flex-col overflow-x-hidden", showBar && "pb-20 sm:pb-0")}>
      {splash && (
        <div id="splash" className={out ? "out" : ""} aria-hidden>
          <div className="sp-in">
            <div className="sp-logo"><LogoMark size={96} /></div>
            <b className="sp-name">{[..."Abhynex"].map((c, i) => <em key={i} style={{ animationDelay: `${0.35 + i * 0.07}s` }}>{c}</em>)}</b>
            <div className="sp-track"><i className="sp-bar" /></div>
            <span className="sp-pct">{pct}%</span>
          </div>
        </div>
      )}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900">Skip to content</a>
      <header className="glass sticky top-0 z-40">
        <div className="container-x flex h-16 items-center gap-4">
          <Logo />
          <nav className="mx-auto hidden gap-1 lg:flex" aria-label="Main">{NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={link}>{label}</NavLink>)}</nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button className="btn btn-ghost h-9 w-9 !p-0" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
            <Link to="/contact" className="hidden text-sm font-medium sm:block">Contact</Link>
            <LinkButton to="/quote" variant="primary" size="sm" className="hidden sm:inline-flex">Get a free quote</LinkButton>
            <button id="mm" className="btn btn-ghost h-9 w-9 !p-0 lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="mp" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 dark:border-slate-800" aria-label="Menu">
              <div className="container-x grid gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex flex-col gap-0.5"><h4 className="mb-1.5 ml-3 text-[11px] font-semibold tracking-[.14em] text-slate-500">PAGES</h4>
                  {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={link}>{label}</NavLink>)}</div>
                <div className="flex flex-col gap-0.5"><h4 className="mb-1.5 ml-3 text-[11px] font-semibold tracking-[.14em] text-slate-500">SERVICES</h4>
                  {services.map((sv) => <NavLink key={sv.slug} to={`/services/${sv.slug}`} className={(p) => cx(link(p), "flex items-center gap-2.5")}><ServiceGlyph name={sv.icon} />{sv.name}</NavLink>)}</div>
                <div className="flex flex-col gap-0.5"><h4 className="mb-1.5 ml-3 text-[11px] font-semibold tracking-[.14em] text-slate-500">GET STARTED</h4>
                  <NavLink to="/quote" className={link}>Get a free quote</NavLink>
                  <NavLink to="/estimate" className={link}>Cost calculator</NavLink>
                  <button className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium muted hover:text-slate-900 dark:hover:text-white" onClick={toggle}>{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}{theme === "dark" ? "Light theme" : "Dark theme"}</button></div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">
        <motion.main id="main" key={pathname} className="flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}><Outlet /></motion.main>
      </AnimatePresence>

      <div className={cx("fixed right-4 z-40 flex flex-col items-center gap-3", showBar ? "bottom-20 sm:bottom-4" : "bottom-4")}>
        <a href={`mailto:${SITE_EMAIL}`} aria-label="Email us on Gmail" title="Email us" className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 bg-white shadow-lg transition hover:scale-105"><GmailIcon /></a>
        {WHATSAPP && (
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Abhynex, I would like to discuss a project.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg transition hover:scale-105"><WaIcon /></a>
        )}
      </div>

      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 sm:hidden">
          <LinkButton to="/quote" variant="primary" size="lg" className="w-full">Get a free quote</LinkButton>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-900">
        <div className="container-x grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-3"><Logo /><p className="muted">A software engineering studio building production-grade websites, AI products, Android apps and business systems for clients in India and worldwide.</p>
            <a className="flex items-center gap-2 break-all muted hover:underline" href={`mailto:${SITE_EMAIL}`}><Mail className="h-4 w-4" />{SITE_EMAIL}</a><p className="flex items-center gap-2 muted"><MapPin className="h-4 w-4" />Solapur, Maharashtra · Remote-first</p></div>
          <FooterCol title="Company" links={[["/about", "About us"], ["/team", "Our team"], ["/portfolio", "Portfolio"], ["/pricing", "Pricing"], ["/blog", "Blog"], ["/contact", "Contact"], ["/faq", "FAQ"]]} />
          <FooterCol title="In Solapur" links={places.map((p) => [`/solapur/${p.slug}`, p.title] as [string, string])} />
          <FooterCol title="Services" links={services.map((s) => [`/services/${s.slug}`, s.name] as [string, string])} />
          <FooterCol title="More" links={[["/for/clinics", "For clinics"], ["/for/coaching-classes", "For coaching classes"], ["/for/shops", "For shops"], ["/for/schools", "For schools"], ["/privacy", "Privacy policy"], ["/terms", "Terms & conditions"], ["/quote", "Get a free quote"]]} />
        </div>
        <p className="container-x mt-8 border-t border-slate-200 pt-5 text-xs muted dark:border-slate-800">© {new Date().getFullYear()} Abhynex. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return <nav aria-label={title}><h3 className="mb-3 text-xs font-semibold muted">{title}</h3><ul className="space-y-2">{links.map(([to, l]) => <li key={to}><Link className="muted hover:text-slate-900 dark:hover:text-white" to={to}>{l}</Link></li>)}</ul></nav>;
}
