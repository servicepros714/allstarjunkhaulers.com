import { Link } from "react-router-dom";
import business from "../../data/business.js";
import styles from "./Pricing.module.css";

function Pricing() {
  return (
    <section id="pricing" className={`section ${styles.pricing}`}>
      <div className={`container ${styles.container}`}>
        <span className="eyebrow">Fair Play Pricing</span>
        <h2 className="section-title">No Surprise Penalties</h2>
        <p className={`section-sub ${styles.subCenter}`}>
          Every job gets an upfront, all-in price before we touch a single item. What we quote is what you pay.
        </p>

        <ul className={styles.checklist}>
          {business.pricing.map((item) => (
            <li key={item} className={styles.checkItem}>
              <span className={styles.checkMark} aria-hidden="true">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link to="/get-estimate" className="btn btn-primary">
          Get My Free Estimate
        </Link>
      </div>
    </section>
  );
}

export default Pricing;
