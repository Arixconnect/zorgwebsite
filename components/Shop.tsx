"use client";
import { useState } from "react";
import {
  Plus,
  Minus,
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Trash2,
  Package,
  Check,
} from "lucide-react";
import {
  categories,
  categoryGroups,
  dateNL,
  groups,
  money,
  publicPath,
  shippingCost,
  slugify,
  visible,
  type Product,
  type Payment,
  type Shipping,
  type Order,
} from "../lib/model";
import { href } from "../lib/navigation";
import { change, useData } from "../lib/store";
import { setQuantity, checkout } from "../lib/commerce";
import { Breadcrumb, Intro, Link, Photo, Panel, Missing, Notice } from "./ui";
export function ProductCard({ p }: { p: Product }) {
  return (
    <Link to={publicPath(p)} className="productcard">
      <div className="productphoto">
        <Photo src={p.images[0] || "/images/studio.webp"} alt={p.name} />
        {!p.stock && <span>Uitverkocht</span>}
      </div>
      <small>{p.category}</small>
      <div className="cardname">
        <h3>{p.name}</h3>
        <strong>{money(p.price)}</strong>
      </div>
    </Link>
  );
}
export function Catalog({ category }: { category?: string }) {
  const d = useData(),
    initial = d.categories.find((c) => slugify(c) === category);
  const [q, setQ] = useState(""),
    [cat, setCat] = useState(initial || ""),
    [group, setGroup] = useState(""),
    [stock, setStock] = useState(false),
    [sort, setSort] = useState("Uitgelicht"),
    [drawer, setDrawer] = useState(false);
  if (category && !initial) return <Missing />;
  const options = d.categories.filter(
    (c) =>
      !group ||
      (d.categoryAssignments?.[c] ||
        groups[categoryGroups[categories.indexOf(c)]]) === group,
  );
  const list = d.products
    .filter(
      (p) =>
        visible(p) &&
        (!cat || p.category === cat) &&
        options.includes(p.category) &&
        (!stock || p.stock > 0) &&
        (p.name + " " + p.category + " " + p.variants.join(" "))
          .toLocaleLowerCase()
          .includes(q.trim().toLocaleLowerCase()),
    )
    .sort((a, b) =>
      sort === "Prijs oplopend"
        ? a.price - b.price
        : sort === "Prijs aflopend"
          ? b.price - a.price
          : sort === "Naam A–Z"
            ? a.name.localeCompare(b.name, "nl")
            : 0,
    );
  const filters = (
    <>
      <label>
        Categorie
        <select
          aria-label="Categorie"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
        >
          <option value="">Alle categorieën</option>
          {options.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={stock}
          onChange={(e) => setStock(e.target.checked)}
        />
        Alleen op voorraad
      </label>
      <button
        className="textlink"
        onClick={() => {
          setCat("");
          setGroup("");
          setStock(false);
          setQ("");
        }}
      >
        Wis alle filters
      </button>
    </>
  );
  return (
    <div className="wrap section">
      <Breadcrumb
        items={[
          { name: "Webshop", to: initial ? "/webshop" : undefined },
          ...(initial ? [{ name: initial }] : []),
        ]}
      />
      <Intro
        eyebrow="De collectie"
        title={initial || "Kleine dingen, met grote aandacht."}
      >
        Kleurrijke vlaggenlijnen, cadeaus en decoratie. Ontdek de patronen en
        bekijk de details in onze demowinkel.
      </Intro>
      <div className="groupbar">
        {["", ...groups].map((g) => (
          <button
            aria-pressed={g === group}
            key={g}
            onClick={() => {
              setGroup(g);
              setCat("");
            }}
          >
            {g || "Alles bekijken"}
          </button>
        ))}
      </div>
      <div className="shoplayout">
        <aside className="filter-side">
          <h2>Filters</h2>
          {filters}
        </aside>
        <div>
          <div className="catalog-tools">
            <label className="search">
              <Search size={18} />
              <input
                id="zoek"
                aria-label="Zoek producten"
                type="search"
                placeholder="Zoek een product"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <button
              className="filter-open btn secondary"
              onClick={() => setDrawer(true)}
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
            <select
              aria-label="Sorteer producten"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {[
                "Uitgelicht",
                "Prijs oplopend",
                "Prijs aflopend",
                "Naam A–Z",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <p className="meta" aria-live="polite">
            {list.length} {list.length === 1 ? "product" : "producten"} ·
            AI-demonstratiebeelden en voorbeeldvoorraad
          </p>
          {list.length ? (
            <div className="productgrid">
              {list.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <Notice>
              Geen producten gevonden. Probeer een andere zoekterm of wis de
              filters.
            </Notice>
          )}
        </div>
      </div>
      {drawer && (
        <Panel name="Productfilters" close={() => setDrawer(false)}>
          {filters}
          <button className="btn" onClick={() => setDrawer(false)}>
            Toon {list.length} producten
          </button>
        </Panel>
      )}
    </div>
  );
}
export function ProductPage({
  slug,
  openCart,
}: {
  slug: string;
  openCart: () => void;
}) {
  const d = useData(),
    p = d.products.find((p) => p.slug === slug && visible(p));
  const [img, setImg] = useState(0),
    [detail, setDetail] = useState(false),
    [qty, setQty] = useState(1),
    [selected, setSelected] = useState(""),
    [err, setErr] = useState("");
  if (!p) return <Missing />;
  const variant = p.variants.includes(selected) ? selected : p.variants[0];
  const gallery = p.images.length ? p.images : ["/images/studio.webp"],
    src = gallery[img] || gallery[0],
    siblings = d.products.filter(
      (x) => x.category === p.category && visible(x),
    );
  return (
    <div className="wrap section">
      <Breadcrumb
        items={[
          { name: "Webshop", to: "/webshop" },
          { name: p.category, to: "/webshop/categorie/" + slugify(p.category) },
          { name: p.name },
        ]}
      />
      <div className="productdetail">
        <div>
          <div className={"detailphoto " + (detail ? "zoom" : "")}>
            <Photo
              src={src}
              priority
              alt={p.name + (detail ? ", detailuitsnede" : "")}
            />
          </div>
          <div className="thumbnails">
            {gallery.map((s, i) => (
              <button
                aria-label={"Afbeelding " + (i + 1)}
                key={i}
                aria-pressed={!detail && img === i}
                onClick={() => {
                  setImg(i);
                  setDetail(false);
                }}
              >
                <Photo src={s} alt="" />
              </button>
            ))}
            <button onClick={() => setDetail(!detail)} aria-pressed={detail}>
              Detail
            </button>
          </div>
          <small>AI-demonstratiebeeld · voorbeeldproduct</small>
        </div>
        <div>
          <div className="eyebrow">{p.category}</div>
          <h1>{p.name}</h1>
          <strong className="price">{money(p.price)}</strong>
          <p>{p.short}</p>
          {siblings.length > 1 && (
            <label>
              Patroon bekijken
              <select
                value={p.id}
                onChange={(e) => {
                  const x = siblings.find((x) => x.id === e.target.value)!;
                  location.assign(href(publicPath(x)));
                }}
              >
                {siblings.map((x) => (
                  <option value={x.id} key={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Uitvoering
            <select
              value={variant}
              onChange={(e) => setSelected(e.target.value)}
            >
              {p.variants.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <p className="availability">
            <Package size={16} />
            {p.stock ? p.stock + " op voorraad in de demo" : "Uitverkocht"}
          </p>
          <form
            className="addrow"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await change((d) => {
                  const old = d.cart.find(
                    (l) => l.product === p.id && l.variant === variant,
                  );
                  setQuantity(d, p.id, variant, (old?.qty || 0) + qty);
                });
                setErr("");
                openCart();
              } catch (e) {
                setErr((e as Error).message);
              }
            }}
          >
            <label>
              Aantal
              <input
                type="number"
                min="1"
                max={p.stock || 1}
                value={qty || ""}
                onChange={(e) => setQty(Number(e.target.value))}
                required
              />
            </label>
            <button className="btn" disabled={!p.stock}>
              <ShoppingBag size={17} />
              In winkelwagen
            </button>
          </form>
          {err && <Notice>{err}</Notice>}
          {[
            ["Over dit product", p.description],
            [
              "Materiaal en afmetingen",
              [p.material, p.size].filter(Boolean).join(" · ") ||
                "Materiaal en afmetingen zijn nog niet bevestigd.",
            ],
            [
              "Verzenden en afhalen",
              "Afhalen is gratis in de demo. Voorbeeldkosten voor verzending zijn € 4,95.",
            ],
            [
              "Retourneren",
              "Bekijk de pagina Verzenden en retourneren of oefen met een herroepingsverzoek.",
            ],
            [
              "Productveiligheid",
              [
                p.safety,
                p.manufacturer && "Fabrikant: " + p.manufacturer,
                p.operator && "Contact: " + p.operator,
                p.instructions,
                p.warnings,
                "SKU " + p.sku,
              ]
                .filter(Boolean)
                .join(" "),
            ],
          ].map(([k, v]) => (
            <details key={k}>
              <summary>{k}</summary>
              <p>{v}</p>
              {k === "Retourneren" && (
                <Link to="/verzenden-en-retourneren" className="textlink">
                  Verzenden en retourneren
                </Link>
              )}
            </details>
          ))}
        </div>
      </div>
      <section className="section">
        <h2>Misschien vind je dit ook mooi</h2>
        <div className="productgrid four">
          {d.products
            .filter((x) => x.id !== p.id && visible(x))
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
        </div>
      </section>
    </div>
  );
}
export function Cart({ compact = false }: { compact?: boolean }) {
  const d = useData(),
    [err, setErr] = useState("");
  const subtotal = d.cart.reduce(
    (sum, l) =>
      sum + (d.products.find((p) => p.id === l.product)?.price || 0) * l.qty,
    0,
  );
  return (
    <div className={compact ? "" : "wrap section reading"}>
      {!compact && <Intro title="Winkelwagen" />}
      {!d.cart.length ? (
        <div className="empty">
          <ShoppingBag />
          <h3>Je winkelwagen is leeg.</h3>
          <Link to="/webshop" className="btn">
            Ontdek de webshop
          </Link>
        </div>
      ) : (
        <>
          {d.cart.map((l) => {
            const p = d.products.find((p) => p.id === l.product);
            if (!p) return null;
            const update = async (n: number) => {
              try {
                await change((d) => setQuantity(d, p.id, l.variant, n));
                setErr("");
              } catch (e) {
                setErr((e as Error).message);
              }
            };
            return (
              <div className="cartline" key={p.id + l.variant}>
                <Photo
                  src={p.images[0] || "/images/studio.webp"}
                  alt={p.name}
                />
                <div>
                  <Link to={publicPath(p)}>
                    <b>{p.name}</b>
                  </Link>
                  <small>
                    {l.variant} · {p.stock} op voorraad
                  </small>
                  <div className="stepper">
                    <button
                      aria-label={"Eén minder van " + p.name}
                      onClick={() => update(l.qty - 1)}
                    >
                      <Minus size={15} />
                    </button>
                    <span>{l.qty}</span>
                    <button
                      aria-label={"Eén meer van " + p.name}
                      onClick={() => update(l.qty + 1)}
                    >
                      <Plus size={15} />
                    </button>
                    <button
                      aria-label={"Verwijder " + p.name}
                      onClick={() => update(0)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <strong>{money(p.price * l.qty)}</strong>
              </div>
            );
          })}
          {err && <Notice>{err}</Notice>}
          <div className="totals">
            <p>
              Subtotaal <b>{money(subtotal)}</b>
            </p>
            <p>
              Afhalen <span>Gratis</span>
            </p>
            <p>
              Totaal bij afhalen <b>{money(subtotal)}</b>
            </p>
          </div>
          <small>Bij verzending komt er € 4,95 bij.</small>
          <div className="actions">
            <Link to="/afrekenen" className="btn">
              Doorgaan naar afrekenen
            </Link>
            {compact && (
              <Link to="/winkelwagen" className="textlink">
                Bekijk winkelwagen
              </Link>
            )}
            <Link to="/webshop" className="textlink">
              Verder winkelen
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
function OrderTotals({
  order,
}: {
  order: Pick<Order, "lines" | "fee" | "total">;
}) {
  return (
    <div className="totals">
      {order.lines.map((l, i) => (
        <p key={i}>
          <span>
            {l.qty} × {l.name}
            <small>{l.variant}</small>
          </span>
          <b>{money(l.qty * l.price)}</b>
        </p>
      ))}
      <p>
        Verzendkosten <b>{money(order.fee)}</b>
      </p>
      <p>
        Totaal <strong>{money(order.total)}</strong>
      </p>
    </div>
  );
}
export function Checkout() {
  const d = useData(),
    [s, setS] = useState<Shipping>("Afhalen"),
    [o, setO] = useState<Payment>("Geslaagd"),
    [err, setErr] = useState(""),
    [busy, setBusy] = useState(false);
  const lines = d.cart.map((l) => {
      const p = d.products.find((x) => x.id === l.product);
      return {
        ...l,
        price: p?.price || 0,
        name: p?.name || "Onbekend product",
      };
    }),
    fee = shippingCost(s),
    total = lines.reduce((sum, l) => sum + l.price * l.qty, fee);
  return (
    <div className="wrap section">
      <Breadcrumb
        items={[
          { name: "Winkelwagen", to: "/winkelwagen" },
          { name: "Afrekenen" },
        ]}
      />
      <Intro eyebrow="Gastcheckout" title="Afrekenen">
        Je oefent met fictieve gegevens. Er volgt geen echte bestelling of
        betaling.
      </Intro>
      {lines.length ? (
        <form
          className="checkoutgrid"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            setBusy(true);
            try {
              const r = await change((d) => checkout(d, s, o));
              if (r.id) {
                location.assign(href("/bestelbevestiging") + "?order=" + r.id);
                return;
              }
              setErr(
                "Demobetaling " +
                  r.payment.toLowerCase() +
                  ". Je winkelwagen is bewaard. Kies een uitkomst om opnieuw te proberen.",
              );
            } catch (e) {
              setErr((e as Error).message);
            }
            setBusy(false);
          }}
        >
          <div>
            <h2>Contactgegevens</h2>
            <label>
              Naam
              <input readOnly value="Sam Voorbeeld" />
            </label>
            <label>
              E-mailadres
              <input readOnly value="sam@example.invalid" />
            </label>
            <fieldset>
              <legend>Hoe wil je de bestelling ontvangen?</legend>
              {(["Afhalen", "Verzenden"] as const).map((v) => (
                <label className="radio" key={v}>
                  <input
                    type="radio"
                    name="levering"
                    checked={s === v}
                    onChange={() => setS(v)}
                  />
                  {v} · {v === "Afhalen" ? "gratis" : money(495)}
                </label>
              ))}
            </fieldset>
            {s === "Verzenden" ? (
              <label>
                Fictief afleveradres
                <input
                  readOnly
                  value="Voorbeeldstraat 1, 1234 AB Voorbeeldstad"
                />
              </label>
            ) : (
              <p>Oefenlocatie voor afhalen: Burchtgracht 1, Huissen.</p>
            )}
            <h2>Betaalmethode</h2>
            <p>iDEAL | Wero · simulatie</p>
            <label>
              Uitkomst van de demobetaling
              <select
                value={o}
                onChange={(e) => setO(e.target.value as Payment)}
              >
                {["Geslaagd", "Mislukt", "Geannuleerd", "In behandeling"].map(
                  (v) => (
                    <option key={v}>{v}</option>
                  ),
                )}
              </select>
            </label>
          </div>
          <aside className="softbox">
            <h2>Je bestelling</h2>
            <OrderTotals order={{ lines, fee, total }} />
            {err && <Notice>{err}</Notice>}
            <button disabled={busy} className="btn">
              Demobestelling plaatsen
            </button>
            <small>Alleen opgeslagen in deze browser.</small>
          </aside>
        </form>
      ) : (
        <Cart compact />
      )}
    </div>
  );
}
export function Confirmation() {
  const d = useData(),
    id =
      typeof window === "undefined"
        ? ""
        : new URLSearchParams(location.search).get("order") || d.lastOrder,
    order = d.orders.find((x) => x.id === id);
  return (
    <div className="wrap section reading">
      <Intro
        eyebrow="Demowinkel"
        title={order ? "Je demobestelling is ontvangen." : "Bestelbevestiging"}
      >
        {order
          ? "Hier vind je de gegevens van je oefenbestelling."
          : "Na het afrekenen vind je hier de bevestiging van je eigen oefenbestelling."}
      </Intro>
      {order && (
        <>
          <p className="availability">
            <Check size={18} />
            {order.id} · Betaling {order.payment.toLowerCase()} ·{" "}
            {order.shipping}
          </p>
          <OrderTotals order={order} />
          <Link to="/herroepen" className="textlink">
            Overeenkomst herroepen
          </Link>
        </>
      )}
      <div className="actions">
        <Link to="/webshop" className="btn">
          Terug naar de webshop
        </Link>
      </div>
    </div>
  );
}
export function Withdrawal() {
  const d = useData(),
    [id, setId] = useState(""),
    [step, setStep] = useState(1),
    [err, setErr] = useState("");
  const found = d.orders.find((o) => o.id === id.trim().toUpperCase());
  return (
    <div className="wrap section reading">
      <Intro eyebrow="Voor gastbestellingen" title="Overeenkomst herroepen">
        Oefen met het herroepen van een aankoop. Een verzoek en een
        retourzending zijn aparte stappen. Het team beoordeelt een terugbetaling
        afzonderlijk.
      </Intro>
      {step === 3 && found ? (
        <Notice>
          Ontvangstbewijs · {found.id}. De volledige demo-overeenkomst van Sam
          Voorbeeld is herroepen op {dateNL(found.withdrawal!)} om{" "}
          {new Date(found.withdrawal!).toLocaleTimeString("nl-NL", {
            timeZone: "Europe/Amsterdam",
          })}
          . Contact: sam@example.invalid. Bewaar dit scherm als bevestiging.
        </Notice>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!found) {
              setErr(
                "Controleer het bestelnummer. Gebruik een bestelling uit deze browser.",
              );
              return;
            }
            if (found.withdrawal) {
              setStep(3);
              return;
            }
            setErr("");
            if (step === 1) {
              setStep(2);
              return;
            }
            try {
              await change((d) => {
                const o = d.orders.find((o) => o.id === found.id);
                if (!o) throw Error("De bestelling is niet meer beschikbaar.");
                o.withdrawal ||= new Date().toISOString();
                o.status = "Retour aangevraagd";
              });
              setStep(3);
            } catch (e) {
              setErr((e as Error).message);
            }
          }}
        >
          <label>
            Bestelnummer
            <input
              required
              placeholder="Bijvoorbeeld MW-1001"
              value={id}
              readOnly={step === 2}
              onChange={(e) => setId(e.target.value)}
            />
          </label>
          <label>
            Naam
            <input readOnly value="Sam Voorbeeld" />
          </label>
          <label>
            E-mailadres voor ontvangst
            <input readOnly value="sam@example.invalid" />
          </label>
          {step === 2 && (
            <p>
              Je herroept de hele demo-overeenkomst voor {found?.id} van{" "}
              {money(found?.total || 0)}.
            </p>
          )}
          {err && <Notice>{err}</Notice>}
          <div className="actions">
            <button className="btn">
              {step === 1 ? "Overeenkomst herroepen" : "Herroeping bevestigen"}
            </button>
            {step === 2 && (
              <button
                type="button"
                className="textlink"
                onClick={() => setStep(1)}
              >
                Wijzigen
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
