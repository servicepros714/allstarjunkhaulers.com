import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import business from "../../data/business.js";
import logo from "../../assets/images/logo.png";
import styles from "./Header.module.css";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Areas", href: "/#areas" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="All-Star Junk Haulers crest" className={styles.logo} />
          <span className={styles.brandText}>
            All-Star
            <em>Junk Haulers</em>
          </span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className={styles.navLink} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={business.phoneHref} className={styles.navPhone}>
            {business.phoneFormatted}
          </a>
          <Link to="/get-estimate" className={`btn btn-primary ${styles.navCta}`} onClick={() => setMenuOpen(false)}>
            Get Free Estimate
          </Link>
        </nav>

        <button
          className={styles.menuToggle}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Header;
