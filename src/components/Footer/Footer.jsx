import { Link } from "react-router-dom";
import business from "../../data/business.js";
import logo from "../../assets/images/logo.png";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <div className={styles.brand}>
            <img src={logo} alt="All-Star Junk Haulers crest" className={styles.logo} />
            <span className={styles.brandText}>All-Star Junk Haulers</span>
          </div>
          <p className={styles.tag}>Fast. Reliable. Professional.</p>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Contact</h3>
          <a href={business.phoneHref} className={styles.link}>
            {business.phoneFormatted}
          </a>
          <span className={styles.link}>
            {business.address.city}, {business.address.state}
          </span>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Hours</h3>
          <span className={styles.link}>{business.hours}</span>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Get Started</h3>
          <Link to="/get-estimate" className={styles.link}>
            Free Estimate
          </Link>
          <a href="/#services" className={styles.link}>
            Our Services
          </a>
          <a href="/#areas" className={styles.link}>
            Service Areas
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </span>
        <span>{business.domain}</span>
      </div>
    </footer>
  );
}

export default Footer;
