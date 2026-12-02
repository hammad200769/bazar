import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <span className="footer-logo">BAZAR</span>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
      <hr />
      <p className="copyright">© {new Date().getFullYear()} BAZAR, All rights reserved</p>
    </footer>
  );
}