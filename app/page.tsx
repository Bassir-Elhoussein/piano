import Link from "next/link";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Nav from "@/components/Nav";
import PianoHero from "@/components/PianoHero";
import Reveal from "@/components/Reveal";
import { MENU, itemCount } from "@/lib/menu";

const HOURS = [
  ["Lundi – Jeudi", "7h30 – 00h00"],
  ["Vendredi", "7h30 – 01h00"],
  ["Samedi", "8h00 – 01h00"],
  ["Dimanche", "8h00 – 00h00"],
];

export default function Home() {
  return (
    <>
      <Nav />

      <header className="hero" id="accueil">
        <PianoHero />
        <div className="copy">
          <h1>
            Le Piano<em>Café · Restaurant · Remara</em>
          </h1>
          <p>
            Un café de velours noir et de touches d&apos;ivoire. Grands crus de café, cuisine soignée et douceurs
            maison, servis comme une mélodie lente.
          </p>
          <div className="cta">
            <a className="btn solid" href="#menu">Découvrir la carte</a>
            <a className="btn" href="#visite">Réserver une table</a>
          </div>
        </div>
        <div className="hint">Touchez une touche, elle chante.</div>
      </header>

      <section className="band about" id="maison">
        <div className="wrap grid">
          <Reveal>
            <div className="rule">La maison</div>
            <h2>
              Une partition de saveurs, <span className="gold">jouée tout en douceur</span>
            </h2>
            <p>
              Au Piano, chaque moment a son tempo. L&apos;adagio d&apos;un café du matin, l&apos;allegro d&apos;un
              déjeuner entre amis, le nocturne d&apos;un dessert à la lumière tamisée. Laque noire, laiton doré et
              musique feutrée composent un écrin calme au cœur de Remara.
            </p>
          </Reveal>
          <Reveal className="notes">
            <div className="note">
              <Icon name="bean" />
              <div><h3>Café d&apos;exception</h3><p>Espresso, latte et créations signature, préparés avec patience.</p></div>
            </div>
            <div className="note">
              <Icon name="note" />
              <div><h3>Ambiance musicale</h3><p>Playlists jazz et piano, pour parler sans élever la voix.</p></div>
            </div>
            <div className="note">
              <Icon name="moon" />
              <div><h3>Du matin au soir</h3><p>Petit-déjeuner, cuisine du chef et pause gourmande jusqu&apos;à tard.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band menu" id="menu">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <div className="rule">La carte</div>
              <h2>Choisissez votre <span className="gold">mouvement</span></h2>
            </div>
            <p>Neuf chapitres, du premier café au dernier gelato. Ouvrez une catégorie pour voir les plats et les prix.</p>
          </Reveal>
          <div className="cats">
            {MENU.map((c) => (
              <Link key={c.id} className="cat" href={`/menu/${c.id}`}>
                <Icon name={c.icon} />
                <small>{c.sub}</small>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <span className="open">Ouvrir <b>{itemCount(c)} plats</b></span>
              </Link>
            ))}
          </div>
          <Reveal className="loyal">
            <div>
              <h3>Le Cercle du Piano</h3>
              <p>Programme fidélité gratuit : cumulez des points à chaque visite et profitez de douceurs offertes.</p>
            </div>
            <a className="btn" href="#visite">Demander au comptoir</a>
          </Reveal>
          <p className="sample">Carte d&apos;exemple : les plats et les prix sont indicatifs, en attendant la carte officielle du Piano.</p>
        </div>
      </section>

      <section className="band visit" id="visite">
        <div className="wrap">
          <Reveal>
            <div className="rule">Nous trouver</div>
            <h2>Une table vous attend, <span className="gold">près du piano</span></h2>
          </Reveal>
          <div className="grid">
            <Reveal>
              <h3>Horaires</h3>
              <ul className="hours">
                {HOURS.map(([d, h]) => (
                  <li key={d}><span>{d}</span><span>{h}</span></li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h3>Adresse</h3>
              <p>Le Piano Café Restaurant<br />Remara, Maroc</p>
              <p>Terrasse, salle climatisée, Wi-Fi.</p>
            </Reveal>
            <Reveal>
              <h3>Réservations</h3>
              <p>Pour une table, un anniversaire ou un événement privé, écrivez-nous sur Instagram.</p>
              <p className="gold">@le.piano_cafe_restaurant</p>
              <div className="cta">
                <a className="btn solid" href="https://www.instagram.com/le.piano_cafe_restaurant/" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </div>
            </Reveal>
          </div>
          <p className="sample">Horaires et services d&apos;exemple, à confirmer avec l&apos;établissement.</p>
        </div>
      </section>

      <Footer />
    </>
  );
}
