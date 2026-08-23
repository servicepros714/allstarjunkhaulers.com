import business from "../../data/business.js";
import styles from "./ServiceArea.module.css";

function ServiceArea() {
  return (
    <section id="areas" className={`section ${styles.areas}`}>
      <div className="container">
        <span className="eyebrow">Home Turf</span>
        <h2 className="section-title">Where We Play</h2>
        <p className="section-sub">
          Based in {business.address.city}, covering all of {business.address.region}.
        </p>

        <div className={styles.list}>
          {business.serviceAreas.map((area) => (
            <span key={area} className={styles.chip}>
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceArea;
