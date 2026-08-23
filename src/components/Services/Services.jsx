import business from "../../data/business.js";
import styles from "./Services.module.css";

function Services() {
  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <span className="eyebrow">The Starting Lineup</span>
        <h2 className="section-title">What We Haul</h2>
        <p className="section-sub">
          From a single couch to a full property cleanout — if it's heavy, awkward, or in the way, it's on our roster.
        </p>

        <div className={styles.grid}>
          {business.services.map((service) => (
            <div key={service.id} className={styles.card}>
              <span className={styles.number}>{service.number}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
