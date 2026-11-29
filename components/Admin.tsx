"use client";
import {
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  LayoutDashboard,
  Package,
  Newspaper,
  ShoppingBag,
  Plus,
  Copy,
  Eye,
  ImagePlus,
} from "lucide-react";
import { CategoryEditor } from "./CategoryEditor";
import { blankProduct } from "../lib/seed";
import { useData, change } from "../lib/store";
import {
  dateNL,
  money,
  publicPath,
  slugify,
  statuses,
  visible,
  type Data,
  type News,
  type Product,
  type Publication,
  type Order,
} from "../lib/model";
import { href } from "../lib/navigation";
import { Intro, Link, Missing, Notice, Photo } from "./ui";
const nav = [
  { r: "/beheer", label: "Overzicht", Icon: LayoutDashboard },
  { r: "/beheer/producten", label: "Producten", Icon: Package },
  { r: "/beheer/bestellingen", label: "Bestellingen", Icon: ShoppingBag },
  { r: "/beheer/nieuws", label: "Nieuws", Icon: Newspaper },
];
const stamp = () => new Date().toISOString();
function slugUnique(
  s: string,
  id: string,
  rows: { id: string; slug: string }[],
) {
  const slug = slugify(s);
  if (!slug) throw Error("Gebruik letters of cijfers in de naam of URL.");
  if (rows.some((x) => x.id !== id && x.slug === slug))
    throw Error("Deze URL wordt al gebruikt. Kies een andere naam of URL.");
  return slug;
}
async function upload(file: File) {
  if (
    !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
    file.size > 8 * 1024 * 1024
  )
    throw Error("Kies een JPG-, PNG- of WebP-foto van maximaal 8 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(bitmap.width * scale));
    cv.height = Math.max(1, Math.round(bitmap.height * scale));
    cv.getContext("2d")!.drawImage(bitmap, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/webp", 0.76);
  } finally {
    bitmap.close();
  }
}
function Images({
  images,
  onChange,
  multiple = false,
}: {
  images: string[];
  onChange: (s: string[]) => void;
  multiple?: boolean;
}) {
  const [err, setErr] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <fieldset>
      <legend>Afbeeldingen</legend>
      <div className="thumbstrip">
        {images.map((s, i) => (
          <div key={i}>
            <Photo src={s} alt={"Afbeelding " + (i + 1)} />
            <button
              className="textlink"
              type="button"
              onClick={() => onChange(images.filter((_, j) => i !== j))}
            >
              Verwijderen
            </button>
          </div>
        ))}
      </div>
      <label>
        <span>
          <ImagePlus size={16} />{" "}
          {multiple
            ? "Productafbeelding toevoegen"
            : "Hoofdafbeelding vervangen"}
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setBusy(true);
            try {
              const url = await upload(f);
              onChange(multiple ? [...images, url] : [url]);
              setErr("");
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      {busy && <p role="status">Afbeelding verkleinen…</p>}
      {err && <Notice>{err}</Notice>}
    </fieldset>
  );
}
function EditorButtons({ archive = false }: { archive?: boolean }) {
  return (
    <div className="actions">
      <button className="btn" value="Gepubliceerd" name="status">
        Publiceren
      </button>
      <button className="btn secondary" value="Concept" name="status">
        Concept opslaan
      </button>
      {archive && (
        <button className="textlink" value="Gearchiveerd" name="status">
          Archiveren
        </button>
      )}
    </div>
  );
}
function action(e: FormEvent<HTMLFormElement>) {
  return (
    ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement)?.value ||
    "Concept"
  );
}
function ProductEditor({ product, d }: { product?: Product; d: Data }) {
  const [p, setP] = useState<Product>(() =>
      structuredClone(product || blankProduct()),
    ),
    [err, setErr] = useState(""),
    [ok, setOk] = useState(""),
    [price, setPrice] = useState(
      product ? (product.price / 100).toFixed(2) : "",
    ),
    [variants, setVariants] = useState(p.variants.join(", ")),
    [newcat, setNewcat] = useState("");
  const set = <K extends keyof Product>(k: K, v: Product[K]) =>
    setP((old) => ({ ...old, [k]: v }));
  const field = (
    k: keyof Product,
    label: string,
    required = false,
    long = false,
  ) => (
    <label key={k}>
      {label}
      {long ? (
        <textarea
          value={String(p[k])}
          onChange={(e) => set(k, e.target.value)}
          required={required}
        />
      ) : (
        <input
          value={String(p[k])}
          onChange={(e) => set(k, e.target.value)}
          required={required}
        />
      )}
    </label>
  );
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const status = action(e) as Publication;
    try {
      const saved = await change((d) => {
        const id = p.id || crypto.randomUUID(),
          name = p.name.trim(),
          slug = slugUnique(p.slug || name, id, d.products),
          cents = Math.round(Number(price.replace(",", ".")) * 100),
          sku = p.sku.trim() || "MW-" + id.slice(0, 8),
          category = newcat.trim() || p.category;
        if (
          !name ||
          !Number.isSafeInteger(cents) ||
          cents < 0 ||
          !Number.isSafeInteger(p.stock) ||
          p.stock < 0
        )
          throw Error("Controleer naam, prijs en voorraad.");
        if (d.products.some((x) => x.id !== id && x.sku === sku))
          throw Error("Het artikelnummer is al in gebruik.");
        if (
          status === "Gepubliceerd" &&
          (!p.images.length || !p.short.trim() || !cents)
        )
          throw Error(
            "Voeg voor publicatie een foto, een korte omschrijving en een prijs toe.",
          );
        const now = stamp(),
          values = variants
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        const item: Product = {
          ...p,
          id,
          name,
          slug,
          sku,
          price: cents,
          category,
          variants: [...new Set(values.length ? values : ["Standaard"])],
          status,
          created: product?.created || now,
          updated: now,
        };
        if (!d.categories.includes(category)) d.categories.push(category);
        d.products = [item, ...d.products.filter((x) => x.id !== id)];
        return item;
      });
      if (!product) {
        location.assign(href("/beheer/producten/" + saved.id));
        return;
      }
      setP(saved);
      setOk("Product opgeslagen als " + status.toLowerCase() + ".");
      setErr("");
    } catch (e) {
      setErr((e as Error).message);
      setOk("");
    }
  }
  return (
    <>
      <Intro
        eyebrow="Productbeheer"
        title={product ? "Product bewerken" : "Product toevoegen"}
      />
      {product && (
        <div className="actions">
          <span className="tag">{p.status}</span>
          <button
            className="textlink"
            onClick={async () => {
              try {
                const id = await change((d) => {
                  const id = crypto.randomUUID(),
                    copy = {
                      ...p,
                      id,
                      name: p.name + " (kopie)",
                      slug: p.slug + "-" + id.slice(0, 8),
                      sku: "MW-" + id.slice(0, 8),
                      status: "Concept" as const,
                      created: stamp(),
                      updated: stamp(),
                    };
                  d.products.unshift(copy);
                  return id;
                });
                location.assign(href("/beheer/producten/" + id));
              } catch (e) {
                setErr((e as Error).message);
              }
            }}
          >
            <Copy size={15} />
            Dupliceren
          </button>
          {visible(p) && (
            <Link to={publicPath(p)} className="textlink">
              <Eye size={16} />
              Bekijk in webshop
            </Link>
          )}
        </div>
      )}
      <form onSubmit={save} className="editor">
        <div className="formpair">
          {field("name", "Productnaam", true)}
          {field("sku", "Artikelnummer (SKU)")}
        </div>
        {field("slug", "URL-naam (leeg = automatisch)")}
        <div className="formpair">
          <label>
            Categorie
            <select
              value={p.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {d.categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Nieuwe categorie (optioneel)
            <input value={newcat} onChange={(e) => setNewcat(e.target.value)} />
          </label>
        </div>
        <div className="formpair">
          <label>
            Prijs in euro
            <input
              inputMode="decimal"
              pattern="[0-9]+([.,][0-9]{1,2})?"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <label>
            Voorraad
            <input
              type="number"
              min="0"
              step="1"
              required
              value={p.stock}
              onChange={(e) => set("stock", Number(e.target.value))}
            />
          </label>
        </div>
        <label>
          Varianten (gescheiden door komma’s)
          <input
            value={variants}
            onChange={(e) => setVariants(e.target.value)}
          />
        </label>
        {field("short", "Korte omschrijving", false, true)}
        {field("description", "Uitgebreide omschrijving", false, true)}
        <Images images={p.images} onChange={(s) => set("images", s)} multiple />
        <details>
          <summary>Productinformatie en veiligheid</summary>
          {(
            [
              ["safety", "Veiligheidsinformatie"],
              ["manufacturer", "Fabrikantgegevens"],
              ["operator", "Verantwoordelijke marktdeelnemer en contact"],
              ["material", "Materialen"],
              ["size", "Afmetingen"],
              ["instructions", "Gebruiksinstructies"],
              ["warnings", "Waarschuwingen"],
              ["documents", "Documentatiereferentie"],
              ["ce", "CE-status indien van toepassing"],
            ] as const
          ).map(([k, l]) => field(k, l))}
          <label className="check">
            <input
              type="checkbox"
              checked={p.reviewed}
              onChange={(e) => set("reviewed", e.target.checked)}
            />
            Interne democontrole afgerond
          </label>
        </details>
        <details>
          <summary>Zoekmachine-informatie</summary>
          {field("seoTitle", "SEO-titel")}
          {field("meta", "Meta-description", false, true)}
        </details>
        {err && <Notice>{err}</Notice>}
        {ok && <Notice>{ok}</Notice>}
        <EditorButtons archive={!!product} />
      </form>
    </>
  );
}
function NewsEditor({ item }: { item?: News }) {
  const [n, setN] = useState<News>(
      item || {
        id: "",
        slug: "",
        title: "",
        intro: "",
        body: "",
        image: "",
        published: false,
        date: stamp(),
      },
    ),
    [msg, setMsg] = useState("");
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const published = action(e) === "Gepubliceerd";
    try {
      const next = await change((d) => {
        const id = n.id || crypto.randomUUID(),
          slug = slugUnique(n.slug || n.title, id, d.news);
        if (
          !n.title.trim() ||
          (published && (!n.image || !n.intro.trim() || !n.body.trim()))
        )
          throw Error(
            "Vul voor publicatie de titel, introductie en artikeltekst in en kies een afbeelding.",
          );
        const next = { ...n, id, slug, published };
        d.news = [next, ...d.news.filter((x) => x.id !== id)];
        return next;
      });
      if (!item) {
        location.assign(href("/beheer/nieuws/" + next.id));
        return;
      }
      setN(next);
      setMsg("Bericht opgeslagen.");
    } catch (e) {
      setMsg((e as Error).message);
    }
  }
  return (
    <>
      <Intro
        eyebrow="Nieuwsbeheer"
        title={item ? "Nieuwsbericht bewerken" : "Nieuwsbericht toevoegen"}
      />
      {item && (
        <div className="actions">
          <span className="tag">
            {n.published ? "Gepubliceerd" : "Concept"}
          </span>
          {n.published && (
            <Link to={"/nieuws/" + n.slug} className="textlink">
              Bekijk nieuwsbericht
            </Link>
          )}
        </div>
      )}
      <form onSubmit={save} className="editor">
        <label>
          Titel
          <input
            required
            value={n.title}
            onChange={(e) => setN({ ...n, title: e.target.value })}
          />
        </label>
        <label>
          Korte introductie
          <textarea
            value={n.intro}
            onChange={(e) => setN({ ...n, intro: e.target.value })}
          />
        </label>
        <label>
          Artikeltekst
          <textarea
            rows={7}
            value={n.body}
            onChange={(e) => setN({ ...n, body: e.target.value })}
          />
        </label>
        <Images
          images={n.image ? [n.image] : []}
          onChange={(s) => setN({ ...n, image: s[0] || "" })}
        />
        {msg && <Notice>{msg}</Notice>}
        <EditorButtons />
      </form>
    </>
  );
}
function Orders({ orders }: { orders: Order[] }) {
  return (
    <div className="records">
      {orders.length ? (
        orders.map((o) => (
          <Link key={o.id} to={"/beheer/bestellingen/" + o.id}>
            <div>
              <b>{o.id}</b>
              <small>
                {dateNL(o.date)} · {o.shipping}
              </small>
            </div>
            <span>{o.status}</span>
            <b>{money(o.total)}</b>
          </Link>
        ))
      ) : (
        <p>Geen bestellingen gevonden.</p>
      )}
    </div>
  );
}
function OrderDetail({ o }: { o: Order }) {
  const [msg, setMsg] = useState("");
  return (
    <>
      <Intro eyebrow="Demobestelling" title={o.id}>
        {dateNL(o.date)} · {o.shipping}
      </Intro>
      <p>Sam Voorbeeld · sam@example.invalid</p>
      {o.shipping === "Verzenden" && (
        <p>Voorbeeldstraat 1, 1234 AB Voorbeeldstad</p>
      )}
      <p>
        Betaalstatus: <b>{o.payment}</b>
      </p>
      <label>
        Bestelstatus
        <select
          aria-label="Bestelstatus"
          value={o.status}
          onChange={async (e) => {
            const status = e.target.value as Order["status"];
            try {
              await change((d) => {
                const item = d.orders.find((i) => i.id === o.id);
                if (!item) throw Error("Bestelling ontbreekt.");
                item.status = status;
              });
              setMsg("Bestelstatus bijgewerkt.");
            } catch (e) {
              setMsg((e as Error).message);
            }
          }}
        >
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {msg && <Notice>{msg}</Notice>}
      <div className="totals">
        {o.lines.map((l, i) => (
          <p key={i}>
            <span>
              {l.qty} × {l.name}
              <small>{l.variant}</small>
            </span>
            <strong>{money(l.price * l.qty)}</strong>
          </p>
        ))}
        <p>
          Verzendkosten <b>{money(o.fee)}</b>
        </p>
        <p>
          Totaal <b>{money(o.total)}</b>
        </p>
      </div>
      {o.withdrawal && (
        <Notice>
          Herroepingsverzoek ontvangen op {dateNL(o.withdrawal)}. Retourzending
          en eventuele terugbetaling volgen afzonderlijk.
        </Notice>
      )}
    </>
  );
}
const subscribeReady = () => () => {};
export function Admin({ path }: { path: string }) {
  const d = useData(),
    [q, setQ] = useState(""),
    [status, setStatus] = useState("");
  const ready = useSyncExternalStore(
    subscribeReady,
    () => true,
    () => false,
  );
  const [, , area, id] = path.split("/");
  if (id && !ready)
    return (
      <div className="wrap section" role="status">
        Beheer laden…
      </div>
    );
  let content: ReactNode;
  if (area === "producten") {
    const p = d.products.find((x) => x.id === id);
    content = id ? (
      p || id === "nieuw" ? (
        <ProductEditor product={p} d={d} />
      ) : (
        <Missing />
      )
    ) : (
      <>
        <Intro eyebrow="Beheeromgeving" title="Producten" />
        <Link to="/beheer/producten/nieuw" className="btn">
          <Plus size={16} />
          Product toevoegen
        </Link>
        <CategoryEditor data={d} />
        <label>
          Zoek een product
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <div className="records">
          {d.products
            .filter((p) =>
              (p.name + " " + p.sku).toLowerCase().includes(q.toLowerCase()),
            )
            .map((p) => (
              <Link key={p.id} to={"/beheer/producten/" + p.id}>
                <Photo src={p.images[0] || "/images/studio.webp"} alt="" />
                <div>
                  <b>{p.name}</b>
                  <small>
                    {p.sku} · {p.stock} op voorraad
                  </small>
                </div>
                <span>{p.status}</span>
                <b>{money(p.price)}</b>
              </Link>
            ))}
        </div>
      </>
    );
  } else if (area === "bestellingen") {
    const o = d.orders.find((x) => x.id === id);
    content = id ? (
      o ? (
        <OrderDetail o={o} />
      ) : (
        <Missing />
      )
    ) : (
      <>
        <Intro eyebrow="Beheeromgeving" title="Bestellingen" />
        <div className="formpair">
          <label>
            Zoek op bestelnummer
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <label>
            Filter op bestelstatus
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Alle statussen</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <Orders
          orders={d.orders.filter(
            (o) =>
              o.id.toLowerCase().includes(q.toLowerCase()) &&
              (!status || o.status === status),
          )}
        />
      </>
    );
  } else if (area === "nieuws") {
    const n = d.news.find((x) => x.id === id);
    content = id ? (
      n || id === "nieuw" ? (
        <NewsEditor item={n} />
      ) : (
        <Missing />
      )
    ) : (
      <>
        <Intro eyebrow="Beheeromgeving" title="Nieuwsbeheer" />
        <Link to="/beheer/nieuws/nieuw" className="btn">
          <Plus size={16} />
          Nieuwsbericht toevoegen
        </Link>
        <div className="records">
          {d.news.map((n) => (
            <Link key={n.id} to={"/beheer/nieuws/" + n.id}>
              <div>
                <b>{n.title}</b>
                <small>{dateNL(n.date)}</small>
              </div>
              <span>{n.published ? "Gepubliceerd" : "Concept"}</span>
            </Link>
          ))}
        </div>
      </>
    );
  } else
    content = (
      <>
        <Intro eyebrow="Beheeromgeving" title="Overzicht">
          Beheer de producten, bestellingen en berichten in deze browser.
        </Intro>
        <div className="stats">
          {[
            [
              "Nieuwe bestellingen",
              d.orders.filter((o) => o.status === "Nieuw").length,
            ],
            [
              "Open bestellingen",
              d.orders.filter(
                (o) => !["Afgerond", "Geannuleerd"].includes(o.status),
              ).length,
            ],
            ["Actieve producten", d.products.filter(visible).length],
            [
              "Lage voorraad (≤ 2)",
              d.products.filter((p) => visible(p) && p.stock <= 2).length,
            ],
          ].map(([k, v]) => (
            <div key={k}>
              <strong>{v}</strong>
              <span>{k}</span>
            </div>
          ))}
        </div>
        <div className="actions">
          <Link to="/beheer/producten/nieuw" className="btn">
            Product toevoegen
          </Link>
          <Link to="/beheer/nieuws/nieuw" className="btn secondary">
            Nieuwsbericht toevoegen
          </Link>
        </div>
        <h2>Recente bestellingen</h2>
        <Orders orders={d.orders.slice(0, 5)} />
        <h2>Lage voorraad</h2>
        <div className="records">
          {d.products
            .filter((p) => visible(p) && p.stock <= 2)
            .map((p) => (
              <Link key={p.id} to={"/beheer/producten/" + p.id}>
                <b>{p.name}</b>
                <span>{p.stock} stuks</span>
              </Link>
            ))}
        </div>
      </>
    );
  return (
    <div className="wrap admin">
      <aside className="adminnav">
        <div className="eyebrow">Demobeheer</div>
        <nav aria-label="Beheernavigatie">
          {nav.map(({ r, label, Icon }) => (
            <Link
              to={r}
              key={r}
              aria-current={
                (r === "/beheer" ? path === r : path.startsWith(r))
                  ? "page"
                  : undefined
              }
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/demo" className="textlink">
          Naar presentatie
        </Link>
      </aside>
      <div className="adminbody">{content}</div>
    </div>
  );
}
