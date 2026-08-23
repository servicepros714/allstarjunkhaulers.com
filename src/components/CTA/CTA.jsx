import { Link } from "react-router-dom";
import business from "../../data/business.js";
import styles from "./CTA.module.css";

function CTA() {
  return (
    <section className={styles.cta}>
      <div className={`container ${styles.inner}`}>
        <div>
          <span className="eyebrow">Ready When You Are</span>
          <h2 className={styles.title}>Let's Clear It Out.</h2>
        </div>
        <div className={styles.actions}>
          <Link to="/get-estimate" className="btn btn-primary">
            Get Free Estimate
          </Link>
          <a href={business.phoneHref} className="btn btn-outline-navy">
            Call {business.phoneFormatted}
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
