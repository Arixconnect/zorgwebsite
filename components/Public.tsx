"use client";
import { useState } from "react";
import {
  Spool,
  Leaf,
  HandHeart,
  BookOpen,
  Store,
  MapPin,
  Phone,
} from "lucide-react";
import { useData } from "../lib/store";
import { dateNL, type News, visible } from "../lib/model";
import {
  Breadcrumb,
  Contacts,
  Intro,
  Link,
  Missing,
  Photo,
  Welcome,
  Notice,
} from "./ui";
import { ProductCard } from "./Shop";
import { labels } from "../lib/routes";
export const services = [
  {
    title: "Werk op maat",
    text: "Samen zoeken we werk dat past bij wat jij kunt en graag doet. Je werkt in je eigen tempo.",
    Icon: Spool,
  },
  {
    title: "Ontspanning",
    text: "Er is ruimte om tot rust te komen, plezier te maken en andere mensen te ontmoeten.",
    Icon: Leaf,
  },
  {
    title: "Zorg op maat",
    text: "We kijken naar jouw wensen en wat jij nodig hebt tijdens de dag.",
    Icon: HandHeart,
  },
  {
    title: "Educatieve activiteiten",
    text: "Ontdek wat je graag wilt leren. We zoeken samen naar een activiteit die bij je past.",
    Icon: BookOpen,
  },
];
const faq = [
  [
    "Voor wie is de dagbesteding?",
    "Voor mensen met een verstandelijke en/of lichamelijke beperking. Neem gerust contact op om te bespreken wat bij jou past.",
  ],
  [
    "Waar vind ik m’n Werkenzo?",
    "Je vindt ons aan Burchtgracht 1 in het centrum van Huissen.",
  ],
  [
    "Hoe kan ik kennismaken?",
    "Bel 026-7851837 of mail het team. Samen kun je een kennismaking afspreken.",
  ],
  [
    "Welke activiteiten kan ik doen?",
    "We bieden werk op maat, ontspanning, zorg op maat en educatieve activiteiten. Jouw wensen en mogelijkheden zijn het vertrekpunt.",
  ],
  [
    "Kan ik iets bestellen in deze webshop?",
    "Je kunt een bestelling oefenen met fictieve gegevens. De betaling, verzending en voorraad in deze preview zijn gesimuleerd.",
  ],
];
export function Services() {
  return (
    <div className="services">
      {services.map(({ title, text, Icon }) => (
        <article key={title}>
          <Icon size={29} strokeWidth={1.45} />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
export function NewsGrid({ items }: { items: News[] }) {
  return (
    <div className="newsgrid">
      {items.map((n) => (
        <Link to={"/nieuws/" + n.slug} key={n.id} className="newscard">
          <Photo src={n.image} alt="Sfeerbeeld bij het voorbeeldbericht" />
          <div>
            <small>Voorbeeldbericht · {dateNL(n.date)}</small>
            <h3>{n.title}</h3>
            <p>{n.intro}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function Home() {
  const d = useData(),
    featured = [
      d.products.find((p) => p.id === "p1" && visible(p)),
      d.products.find((p) => p.id === "p7" && visible(p)),
      d.products.find((p) => p.id === "p10" && visible(p)),
      d.products.find((p) => p.id === "p4" && visible(p)),
    ].filter((p) => !!p);
  return (
    <>
      <section className="hero">
        <div className="wrap herogrid">
          <div className="herocopy">
            <div className="eyebrow">
              <i />
              Dagbesteding in Huissen
            </div>
            <h1>
              Samen maken <br />
              we de dag
              <br />
              <em>betekenisvol.</em>
            </h1>
            <p>
              Een fijne plek waar je jezelf kunt zijn, anderen ontmoet en
              activiteiten ontdekt die bij jou passen.
            </p>
            <div className="actions">
              <Link to="/kennismaken" className="btn">
                Maak kennis met ons
              </Link>
              <Link to="/webshop" className="btn secondary">
                <Store size={17} />
                Ontdek onze webshop
              </Link>
            </div>
          </div>
          <figure className="herophoto">
            <Photo
              src="/images/hero.webp"
              alt="Sfeerbeeld van handen en kleurrijke stoffen aan een creatieve werktafel"
              priority
            />
            <figcaption>AI-sfeerbeeld</figcaption>
          </figure>
        </div>
      </section>
      <section className="introband">
        <div className="wrap introlayout">
          <div>
            <div className="eyebrow">
              <i />
              Onze dagbesteding
            </div>
            <h2>
              Jouw mogelijkheden
              <br />
              staan <em>centraal.</em>
            </h2>
          </div>
          <div>
            <p>
              Bij Dagbesteding m’n Werkenzo kijken we samen naar wat bij jou
              past. Of je nu graag creatief bezig bent, nieuwe dingen wilt leren
              of anderen wilt ontmoeten. Er is ruimte voor jouw wensen en
              mogelijkheden.
            </p>
            <Link to="/dagbesteding" className="textlink">
              Meer over de dagbesteding
            </Link>
          </div>
        </div>
        <div className="wrap">
          <Services />
        </div>
      </section>
      <section className="wrap section">
        <div className="eyebrow">
          <i />
          De webshop
        </div>
        <div className="sectionhead">
          <div>
            <h2>
              Kleine dingen, met <em>grote aandacht.</em>
            </h2>
            <p>
              Ontdek kleurrijke vlaggenlijnen, bijzondere cadeaus en decoratie
              in de webshop van m’n Werkenzo. De foto’s tonen AI-voorbeelden.
            </p>
          </div>
          <Link to="/webshop" className="textlink">
            Bekijk alle producten
          </Link>
        </div>
        <div className="productgrid four">
          {featured.map((p) => (
            <ProductCard p={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="quote">
        <div className="wrap quotegrid">
          <figure>
            <Photo
              src="/images/studio.webp"
              alt="AI-sfeerbeeld van een lichte creatieve werkruimte"
            />
            <figcaption>AI-sfeerbeeld</figcaption>
          </figure>
          <div>
            <div className="eyebrow">Onze overtuiging</div>
            <h2>
              Wij staan voor <em>persoonlijke aandacht!</em>
            </h2>
            <Link to="/over-ons" className="textlink">
              Leer ons kennen
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="sectionhead">
          <h2>Nieuws uit de dagbesteding</h2>
          <Link to="/nieuws" className="textlink">
            Alle berichten
          </Link>
        </div>
        <NewsGrid items={d.news.filter((n) => n.published).slice(0, 3)} />
      </section>
      <Welcome />
    </>
  );
}
const legal: Record<string, string[][]> = {
  "/privacy": [
    [
      "Welke gegevens gebruikt de preview?",
      "De winkelwagen, voorbeeldbestellingen, nieuws en productwijzigingen blijven in deze browser. Gebruik uitsluitend fictieve gegevens. Het kennismakingsformulier verstuurt niets.",
    ],
    [
      "Vragen over je gegevens",
      "Bel of mail de organisatie voor vragen over privacy. Voor de livegang worden de verantwoordelijke, doeleinden, grondslagen, ontvangers, bewaartermijnen en je rechten uitgewerkt.",
    ],
  ],
  "/cookies": [
    [
      "Opslag op dit apparaat",
      "De demo gebruikt lokale browseropslag voor de winkelwagen, voorraad, bestellingen en beheer. Er zijn geen advertentiecookies, trackingpixels of externe lettertypen.",
    ],
    [
      "Gegevens wissen",
      "Je kunt de sitegegevens in je browser verwijderen of via de presentatiepagina de demogegevens terugzetten.",
    ],
  ],
  "/algemene-voorwaarden": [
    [
      "Oefenen met bestellen",
      "Alle aankopen in deze preview zijn fictief. De winkel verwerkt geen echte betalingen en levert geen artikelen.",
    ],
    [
      "Voor de echte winkel",
      "De organisatie moet prijzen, levering, betaling, garantie, klachten en herroeping bevestigen voordat de winkel opent. Bij verkoop aan consumenten geldt wettelijke garantie.",
    ],
  ],
  "/verzenden-en-retourneren": [
    [
      "Afhalen of verzenden",
      "Bij het oefenen is afhalen gratis. Voor verzending rekent de demo € 4,95. Werkelijke kosten, levertijden en afhaalafspraken volgen voor de opening.",
    ],
    [
      "Herroepen en terugsturen",
      "Je kunt via de herroepingspagina een oefenverzoek doen. Terugsturen is een aparte stap. Verstuur geen producten naar aanleiding van deze preview.",
    ],
    [
      "Terugbetaling",
      "Het team beoordeelt het verzoek. Er wordt in deze demo geen geld geïnd of teruggestort.",
    ],
  ],
  "/toegankelijkheid": [
    [
      "Bediening",
      "De website is te gebruiken met toetsenbord en vergrote tekst. Met Tab ga je naar het volgende onderdeel. Met Escape sluit je een menu of winkelwagenpaneel.",
    ],
    [
      "Iets lastig te gebruiken?",
      "Bel of mail ons en vertel op welke pagina je vastloopt. WCAG 2.2 AA is het ontwerpdoel. Een volledige onafhankelijke beoordeling staat nog open.",
    ],
  ],
  "/klachtenregeling": [
    [
      "Een klacht bespreken",
      "Je kunt contact opnemen met het team als je ergens ontevreden over bent.",
    ],
    [
      "Definitieve regeling",
      "De toepasselijke klachtenregeling, klachtenfunctionaris en mogelijke geschilleninstantie moeten door de organisatie worden bevestigd.",
    ],
  ],
};
export function InfoPage({ path }: { path: string }) {
  const d = useData();
  const [sent, setSent] = useState(false);
  if (path.startsWith("/nieuws/")) {
    const n = d.news.find((n) => n.published && path === "/nieuws/" + n.slug);
    return n ? (
      <article className="wrap reading section">
        <Breadcrumb
          items={[{ name: "Nieuws", to: "/nieuws" }, { name: n.title }]}
        />
        <Intro eyebrow={"Voorbeeldbericht · " + dateNL(n.date)} title={n.title}>
          {n.intro}
        </Intro>
        <Photo
          className="articlephoto"
          src={n.image}
          alt={"Demonstratiebeeld bij " + n.title}
        />
        <p className="preline">{n.body}</p>
      </article>
    ) : (
      <Missing />
    );
  }
  const title = labels[path];
  if (!title) return <Missing />;
  return (
    <div className="wrap section">
      <Breadcrumb items={[{ name: title }]} />
      {path === "/nieuws" ? (
        <>
          <Intro eyebrow="m’n Werkenzo" title="Nieuws">
            Lees de voorbeeldberichten uit de demonstratie.
          </Intro>
          <NewsGrid items={d.news.filter((n) => n.published)} />
        </>
      ) : path === "/veelgestelde-vragen" ? (
        <>
          <Intro title={title}>
            Antwoorden over onze dagbesteding en de webshop.
          </Intro>
          <div className="reading">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </>
      ) : path === "/kennismaken" || path === "/contact" ? (
        <>
          <Intro
            eyebrow="In het centrum van Huissen"
            title={
              path === "/contact" ? "Contact" : "Je bent van harte welkom."
            }
          >
            Wil je weten of de dagbesteding bij je past? Bespreek met het team welke stappen nodig zijn en of een indicatie nodig is.
          </Intro>
          <div className="split">
            <section className="softbox">
              <h2>Dagbesteding m’n Werkenzo</h2>
              <Contacts />
              <p>KvK 76195023</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Burchtgracht+1+6851+BJ+Huissen"
                className="textlink"
              >
                <MapPin size={16} />
                Route bekijken
              </a>
            </section>
            <section>
              <h2>Kennismaken</h2>
              <p>
                Probeer het formulier met de voorbeeldgegevens. Vul geen
                medische of gevoelige informatie in.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label>
                  Voorbeeldnaam
                  <input value="Sam Voorbeeld" readOnly />
                </label>
                <label>
                  Voorbeeldmail
                  <input value="sam@example.invalid" readOnly />
                </label>
                <label>
                  Waarover wil je contact?
                  <select>
                    <option>Kennismaking</option>
                    <option>Een algemene vraag</option>
                    <option>De webshop</option>
                  </select>
                </label>
                <button className="btn">
                  <Phone size={16} />
                  Formulier uitproberen
                </button>
              </form>
              {sent && (
                <Notice>
                  Het formulier is getest. Er is geen bericht verzonden.
                </Notice>
              )}
            </section>
          </div>
        </>
      ) : legal[path] ? (
        <article className="reading">
          <Intro eyebrow="Concept voor de preview" title={title} />
          {legal[path].map(([h, p]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
          <div className="actions">
            <Link to="/contact" className="textlink">
              Contact met het team
            </Link>
            <Link to="/herroepen" className="textlink">
              Overeenkomst herroepen
            </Link>
          </div>
        </article>
      ) : (
        <>
          <div className="editorialsplit">
            <div>
              <Intro
                eyebrow="Dagbesteding in Huissen"
                title={
                  path === "/over-ons"
                    ? "Wij staan voor persoonlijke aandacht!"
                    : path === "/activiteiten"
                      ? "Ontdek wat bij jou past."
                      : "Een dag op jouw manier."
                }
              >
                {path === "/over-ons"
                  ? "In het centrum van Huissen vind je een veilige en gezellige plek om anderen te ontmoeten."
                  : "Werk op maat, ontspanning, zorg en educatieve activiteiten voor mensen met een verstandelijke en/of lichamelijke beperking."}
              </Intro>
              <p>
                We kijken samen naar jouw wensen en mogelijkheden. Je kunt
                nieuwe dingen leren of juist iets doen wat je al graag doet.
                Plezier en contact met anderen staan centraal. Je werkt zonder
                werkdruk.
              </p>
              <div className="actions">
                <Link to="/kennismaken" className="btn">
                  Maak kennis met ons
                </Link>
                <Link
                  to={
                    path === "/activiteiten" ? "/dagbesteding" : "/activiteiten"
                  }
                  className="textlink"
                >
                  {path === "/activiteiten"
                    ? "Over de dagbesteding"
                    : "Bekijk de activiteiten"}
                </Link>
              </div>
            </div>
            <figure>
              <Photo
                src={
                  path === "/activiteiten"
                    ? "/images/hero.webp"
                    : "/images/studio.webp"
                }
                alt="AI-sfeerbeeld van een creatieve werkplek"
              />
              <figcaption>AI-sfeerbeeld</figcaption>
            </figure>
          </div>
          <h2>Wat je bij ons kunt doen</h2>
          <Services />
          <Welcome />
        </>
      )}
    </div>
  );
}
