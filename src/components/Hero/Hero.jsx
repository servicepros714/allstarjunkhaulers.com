import { Link } from "react-router-dom";
import business from "../../data/business.js";
import beforeAfter from "../../assets/images/before-after-2.png";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.stripes} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={`pennant ${styles.pennantBadge}`}>Laguna Beach's Home Team</span>

          <h1 className={styles.headline}>
            Junk Gone.
            <br />
            <span className={styles.headlineAccent}>Game Won.</span>
          </h1>

          <p className={styles.sub}>
            All-Star Junk Haulers clears furniture, appliances, and full cleanouts across{" "}
            {business.address.city} and South Orange County — same-day, no hidden fees, no heavy lifting for you.
          </p>

          <div className={styles.actions}>
            <Link to="/get-estimate" className="btn btn-primary">
              Get Free Estimate
            </Link>
            <a href={business.phoneHref} className="btn btn-secondary">
              Call {business.phoneFormatted}
            </a>
          </div>

          <div className={styles.scoreboard}>
            {business.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frame}>
            <img src={beforeAfter} alt="Garage cleared out by All-Star Junk Haulers" />
            <span className={styles.frameTag}>Real Job. Real Results.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
