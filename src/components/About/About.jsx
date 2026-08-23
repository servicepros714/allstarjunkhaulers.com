import business from "../../data/business.js";
import styles from "./About.module.css";

function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.container}`}>
        <span className="eyebrow">Home Team Advantage</span>
        <h2 className="section-title">Locally Owned. Locally Trusted.</h2>
        <p className={styles.text}>
          All-Star Junk Haulers is a {business.address.city}-based crew serving {business.address.region}. We
          started this company because too many junk removal jobs felt like dealing with a stranger — vague
          pricing, no-shows, and junk that ended up in a landfill instead of a donation center. We run it
          differently: upfront pricing, on-time crews, and a habit of sorting what we haul so more of it ends up
          reused or recycled instead of buried.
        </p>
        <p className={styles.text}>
          Every job, big or small, gets the same treatment — show up on time, work fast, leave the space clean,
          and treat your property like it's our own.
        </p>

        <div className={styles.badges}>
          {business.trustBadges.map((badge) => (
            <span key={badge} className={styles.badge}>
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
