import img1 from "../../assets/images/before-after-1.png";
import img2 from "../../assets/images/before-after-2.png";
import img3 from "../../assets/images/before-after-3.png";
import styles from "./BeforeAfter.module.css";

const jobs = [
  { image: img1, label: "Room Cleanout" },
  { image: img2, label: "Garage Cleanout" },
  { image: img3, label: "Workshop Cleanout" },
];

function BeforeAfter() {
  return (
    <section id="work" className={`section ${styles.work}`}>
      <div className="container">
        <span className="eyebrow">Game Film</span>
        <h2 className="section-title">Before &amp; After</h2>
        <p className="section-sub">Real jobs, real crews, real results — no stock photos on this roster.</p>

        <div className={styles.grid}>
          {jobs.map((job) => (
            <figure key={job.label} className={styles.item}>
              <img src={job.image} alt={`${job.label} before and after by All-Star Junk Haulers`} />
              <figcaption className={styles.caption}>{job.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BeforeAfter;
