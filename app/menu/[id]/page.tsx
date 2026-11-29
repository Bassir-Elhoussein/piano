import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { MENU, getCategory } from "@/lib/menu";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return MENU.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCategory((await params).id);
  return { title: c ? `${c.title} · La carte · Le Piano` : "La carte · Le Piano" };
}

export default async function CategoryPage({ params }: Params) {
  const { id } = await params;
  const i = MENU.findIndex((c) => c.id === id);
  if (i < 0) notFound();
  const c = MENU[i];
  const prev = MENU[(i + MENU.length - 1) % MENU.length];
  const next = MENU[(i + 1) % MENU.length];

  return (
    <>
      <Nav solid />
      <main className="catpage">
        <div className="chips">
          <Link href="/#menu">← Toute la carte</Link>
          {MENU.map((m) => (
            <Link key={m.id} href={`/menu/${m.id}`} className={m.id === c.id ? "on" : undefined} aria-current={m.id === c.id ? "page" : undefined}>
              {m.title}
            </Link>
          ))}
        </div>
        <div className="band catbody">
          <div className="wrap">
            <div className="cathead">
              <div>
                <div className="rule">{c.sub}</div>
                <h2>{c.title}</h2>
                <p>{c.description}</p>
              </div>
              <Link className="btn" href="/#menu">Retour à la carte</Link>
            </div>

            {c.groups.map((g) => (
              <div className="group" key={g.title}>
                <h3>{g.title}</h3>
                <div className="items">
                  {g.items.map(([name, desc, price, tag]) => (
                    <div className="item" key={name}>
                      <div className="row">
                        <span className="n">
                          {name}
                          {tag && <span className="tag">{tag}</span>}
                        </span>
                        <span className="dots" />
                        <span className="p">{price} DH</span>
                      </div>
                      <p className="d">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="catnav">
              <Link className="btn" href={`/menu/${prev.id}`}>← {prev.title}</Link>
              <Link className="btn" href={`/menu/${next.id}`}>{next.title} →</Link>
            </div>
            <p className="sample">Carte d&apos;exemple : plats et prix indicatifs.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
