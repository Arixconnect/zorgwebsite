"use client";
import { useState } from "react";
import { reset, useData } from "../lib/store";
import { seed } from "../lib/seed";
import { publicPath, asset } from "../lib/model";
import { Intro, Link, Notice, Photo } from "./ui";
export function Presentation({ brand = false }: { brand?: boolean }) {
  const d = useData(),
    [ask, setAsk] = useState(false),
    [msg, setMsg] = useState("");
  if (brand)
    return (
      <div className="wrap section">
        <Link to="/demo" className="textlink">
          Terug naar de presentatie
        </Link>
        <Intro eyebrow="Conceptidentiteit" title="De geweven W">
          Twee draden volgen elk hun eigen weg en vormen samen de W van
          Werkenzo. Het okerkleurige steekje verwijst naar het textiel in de
          winkel.
        </Intro>
        <div className="brandgrid">
          {[
            ["primary", "Primair logo"],
            ["horizontal", "Horizontaal woordmerk"],
            ["mark", "Compact beeldmerk"],
            ["monochrome", "Monochroom"],
            ["white", "Witte variant"],
            ["favicon", "Favicon"],
          ].map(([v, l]) => (
            <figure
              key={v}
              className={"brandtile " + (v === "white" ? "dark" : "")}
            >
              <Photo src={"/brand/" + v + ".svg"} alt={l} />
              <figcaption>
                <a href={asset("/brand/" + v + ".svg")} download>
                  {l} · SVG
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <h2>Het kleurenpalet</h2>
        <div className="palette">
          {["#62C1C7", "#287A80", "#EAF6F6", "#FAF9F6", "#243538"].map((c) => (
            <div key={c}>
              <i style={{ background: c }} />
              {c}
            </div>
          ))}
        </div>
        <h2>Letters met karakter</h2>
        <p>
          Manrope voor lopende tekst en bediening. Instrument Serif geeft de
          koppen een warme, redactionele uitstraling.
        </p>
        <p>Het logo is een ontwerpvoorstel voor de klantpresentatie.</p>
      </div>
    );
  return (
    <div className="wrap section">
      <Intro
        eyebrow="Arix Marketing · Presentatieomgeving"
        title="Ontdek de preview."
      >
        Loop van kennismaking naar een oefenbestelling en bekijk daarna het
        resultaat in het beheer. Gebruik tijdens de presentatie hetzelfde
        browserprofiel.
      </Intro>
      <div className="demolinks">
        {[
          [
            "Website",
            [
              ["Homepage", "/"],
              ["Logo en huisstijl", "/demo/brand"],
              ["Dagbesteding", "/dagbesteding"],
              ["Kennismaken", "/kennismaken"],
            ],
          ],
          [
            "Webshop",
            [
              ["Productcatalogus", "/webshop"],
              ["Een vlaggenlijn", publicPath(seed.products[0])],
              ["Winkelwagen", "/winkelwagen"],
              ["Afrekenen", "/afrekenen"],
              ["Bestelbevestiging", "/bestelbevestiging"],
              ["Herroeping", "/herroepen"],
            ],
          ],
          [
            "Beheer",
            [
              ["Dashboard", "/beheer"],
              ["Productbeheer", "/beheer/producten"],
              ["Bestellingenbeheer", "/beheer/bestellingen"],
              ["Nieuwsbeheer", "/beheer/nieuws"],
            ],
          ],
        ].map(([title, links]) => (
          <section key={title as string}>
            <h2>{title}</h2>
            {(links as string[][]).map(([label, to]) => (
              <Link key={to} to={to} className="textlink">
                {label}
              </Link>
            ))}
          </section>
        ))}
      </div>
      <section className="softbox">
        <h2>Opnieuw beginnen</h2>
        <p>
          De demo bevat nu {d.products.length} producten en {d.orders.length}{" "}
          bestellingen. Terugzetten wist de wijzigingen in deze browser.
        </p>
        {ask ? (
          <div className="actions">
            <button
              className="btn"
              onClick={async () => {
                try {
                  await reset();
                  setMsg("De demo is teruggezet naar de beginstatus.");
                } catch (e) {
                  setMsg((e as Error).message);
                }
                setAsk(false);
              }}
            >
              Ja, zet de demo terug
            </button>
            <button className="btn secondary" onClick={() => setAsk(false)}>
              Annuleren
            </button>
          </div>
        ) : (
          <button className="btn secondary" onClick={() => setAsk(true)}>
            Demo resetten
          </button>
        )}
        {msg && <Notice>{msg}</Notice>}
      </section>
    </div>
  );
}
