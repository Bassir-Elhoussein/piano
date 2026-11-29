import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Image src="/logo-round.png" alt="" width={56} height={56} />
        <span>Le Piano · Café Restaurant · Remara</span>
      </div>
      <span>© {new Date().getFullYear()} Le Piano. Tous droits réservés.</span>
    </footer>
  );
}
