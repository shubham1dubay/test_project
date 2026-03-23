import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Cooffiz</div>
      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}