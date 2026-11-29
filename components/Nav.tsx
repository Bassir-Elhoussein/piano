"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Nav({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid);

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  return (
    <nav className={`nav${scrolled ? " solid" : ""}`}>
      <Link className="brand" href="/">
        <Image src="/logo-round.png" alt="Logo Le Piano" width={48} height={48} priority />
        <span>LE PIANO</span>
      </Link>
      <div className="links">
        <Link href="/#accueil">Accueil</Link>
        <Link href="/#maison">La maison</Link>
        <Link className="k" href="/#menu">La carte</Link>
        <Link href="/#visite">Nous trouver</Link>
      </div>
    </nav>
  );
}
