"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  X,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Menu,
  Search,
  ShoppingBag,
  HeartHandshake,
} from "lucide-react";
import { asset, tel, mail } from "../lib/model";
import { href } from "../lib/navigation";
import { labels } from "../lib/routes";
export function Link({
  to,
  children,
  className = "",
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...rest} href={href(to)} className={className}>
      {children}
    </a>
  );
}
export function Photo({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const editorial =
    src === "/images/hero.webp" || src === "/images/studio.webp";
  const width = src === "/images/hero.webp" ? 1440 : 1280;
  return (
    <img
      src={asset(src)}
      srcSet={
        editorial
          ? asset(src.replace(".webp", "-720.webp")) +
            " 720w, " +
            asset(src) +
            " " +
            width +
            "w"
          : undefined
      }
      sizes={editorial ? "(max-width: 680px) 92vw, 48vw" : undefined}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
export function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="intro">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {children && <div className="lead">{children}</div>}
    </header>
  );
}
export function Panel({
  name,
  close,
  children,
}: {
  name: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const focus = document.activeElement as HTMLElement;
    d.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = old;
      focus?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label={name}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) {
          const box = ref.current!.getBoundingClientRect();
          if (e.clientX < box.left || e.clientX > box.right) close();
        }
      }}
    >
      <div className="drawer-top">
        <h2>{name}</h2>
        <button className="icon" aria-label="Sluiten" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
const nav = ["/dagbesteding", "/over-ons", "/webshop", "/nieuws", "/contact"];
export function Header({
  count,
  openCart,
  path,
}: {
  count: number;
  openCart: () => void;
  path: string;
}) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <a className="skip" href="#inhoud">
        Ga naar de inhoud
      </a>
      <div className="utility">
        <div className="wrap">
          <span>
            <MapPin size={14} />
            Burchtgracht 1, Huissen
          </span>
          <a href="tel:+31267851837">
            <Phone size={13} />
            {tel}
          </a>
        </div>
      </div>
      <header className="sitehead">
        <div className="wrap headrow">
          <Link to="/" className="logo">
            <Photo
              priority
              src="/brand/horizontal.svg"
              alt="m’n Werkenzo – naar de homepage"
            />
          </Link>
          <nav className="desktopnav" aria-label="Hoofdnavigatie">
            {nav.map((r) => (
              <Link
                key={r}
                to={r}
                aria-current={path === r ? "page" : undefined}
              >
                {labels[r]}
              </Link>
            ))}
          </nav>
          <div className="head-actions">
            <a
              href={href("/webshop") + "#zoek"}
              className="icon search-icon"
              aria-label="Zoek in de webshop"
            >
              <Search size={20} />
            </a>
            <button
              onClick={openCart}
              className="icon bag"
              aria-label={"Winkelwagen, " + count + " artikelen"}
            >
              <ShoppingBag size={20} />
              <span>{count}</span>
            </button>
            <Link to="/kennismaken" className="btn small contactbtn">
              Kennismaken
            </Link>
            <button
              className="mobile-menu icon"
              aria-label="Menu openen"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <Panel close={() => setMenu(false)} name="Menu">
          <nav className="mobile-links">
            {[
              ...nav,
              "/kennismaken",
              "/activiteiten",
              "/veelgestelde-vragen",
            ].map((r) => (
              <Link key={r} to={r}>
                {labels[r]}
              </Link>
            ))}
          </nav>
        </Panel>
      )}
    </>
  );
}
export function Breadcrumb({
  items,
}: {
  items: { name: string; to?: string }[];
}) {
  return (
    <nav className="crumb" aria-label="Broodkruimelpad">
      <Link to="/">Home</Link>
      {items.map((v, i) => (
        <span key={i}>
          <ChevronRight size={14} />
          {v.to ? <Link to={v.to}>{v.name}</Link> : v.name}
        </span>
      ))}
    </nav>
  );
}
export const legalRoutes = [
  "/privacy",
  "/cookies",
  "/algemene-voorwaarden",
  "/verzenden-en-retourneren",
  "/herroepen",
  "/toegankelijkheid",
  "/klachtenregeling",
];
export function Contacts() {
  return (
    <address>
      <span>
        <MapPin size={18} />
        Burchtgracht 1, 6851 BJ Huissen
      </span>
      <a href="tel:+31267851837">
        <Phone size={18} />
        {tel}
      </a>
      <a href={"mailto:" + mail}>
        <Mail size={18} />
        {mail}
      </a>
    </address>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footergrid">
        <div>
          <Link to="/">
            <Photo src="/brand/white.svg" alt="Dagbesteding m’n Werkenzo" />
          </Link>
          <Contacts />
          <p>KvK 76195023</p>
        </div>
        <div>
          <h2>Ontdek</h2>
          {[
            ...nav,
            "/activiteiten",
            "/veelgestelde-vragen",
            "/kennismaken",
          ].map((r) => (
            <Link key={r} to={r}>
              {labels[r]}
            </Link>
          ))}
        </div>
        <div>
          <h2>Winkelinformatie</h2>
          {["/winkelwagen", ...legalRoutes].map((r) => (
            <Link key={r} to={r}>
              {labels[r]}
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap footnote">
        <span>Dagbesteding m’n Werkenzo</span>
        <span>Website door Arix Marketing</span>
      </div>
    </footer>
  );
}
export function Welcome() {
  return (
    <section className="welcome">
      <HeartHandshake size={33} strokeWidth={1.5} />
      <h2>Je bent van harte welkom.</h2>
      <p>
        Ben je benieuwd naar onze dagbesteding? Neem gerust contact met ons op.
        We maken graag kennis met je.
      </p>
      <div className="actions">
        <Link to="/kennismaken" className="btn">
          Maak kennis met ons
        </Link>
        <a className="textlink" href="tel:+31267851837">
          Bel {tel}
        </a>
      </div>
    </section>
  );
}
export function Missing() {
  return (
    <div className="wrap section">
      <Intro title="Deze pagina is niet beschikbaar">
        Het artikel kan een concept zijn of uit de demo zijn gehaald.
      </Intro>
      <Link to="/" className="btn">
        Terug naar de homepage
      </Link>
    </div>
  );
}
export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="notice" role="status">
      {children}
    </p>
  );
}
