import { useState } from "react";
import { Link } from "react-router-dom";
import business from "../../data/business.js";
import logo from "../../assets/images/logo.png";
import styles from "./GetEstimate.module.css";

const TOTAL_STEPS = 3;

const JUNK_TYPES = [
  { id: "household", label: "Household Items", sublabel: "Furniture, appliances, general clutter" },
  { id: "garage", label: "Garage & Storage", sublabel: "Bins, shelving, gear, overflow" },
  { id: "yard", label: "Yard & Construction", sublabel: "Debris, wood, renovation materials" },
  { id: "fullproperty", label: "Full Property", sublabel: "Estate, foreclosure, or move-out cleanout" },
];

function formatPhone(digits) {
  const len = digits.length;
  if (len === 0) return "";
  if (len < 4) return `(${digits}`;
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

const ALLOWED_KEYS = ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];

function GetEstimate() {
  const [step, setStep] = useState(1);
  const [inServiceArea, setInServiceArea] = useState(null);
  const [junkTypes, setJunkTypes] = useState([]);
  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const phone = formatPhone(phoneDigits);

  const toggleJunkType = (id) => {
    setJunkTypes((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  const handlePhoneKeyDown = (e) => {
    if (ALLOWED_KEYS.includes(e.key) || e.metaKey || e.ctrlKey) return;
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhoneDigits(digits);
  };

  const handlePhonePaste = (e) => {
    e.preventDefault();
    const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 10);
    setPhoneDigits(digits);
  };

  const goNext = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <header className={styles.minimalHeader}>
        <Link to="/" className={styles.brand}>
          <img src={logo} alt="All-Star Junk Haulers crest" className={styles.logo} />
          <span>All-Star Junk Haulers</span>
        </Link>
        <a href={business.phoneHref} className={styles.headerPhone}>
          {business.phoneFormatted}
        </a>
      </header>

      <main className={styles.main}>
        {!submitted && (
          <>
            <div className={styles.trustBadge}>
              <span className={styles.trustIcon} aria-hidden="true">
                ✓
              </span>
              Free, No-Obligation Estimate
            </div>

            <ol className={styles.progress} aria-label={`Step ${step} of ${TOTAL_STEPS}`}>
              {[1, 2, 3].map((n, i) => (
                <li key={n} className={styles.progressItem}>
                  <span className={`${styles.progressCircle} ${step >= n ? styles.progressCircleActive : ""}`}>
                    {n}
                    <span className={styles.srOnly}>{step > n ? " (complete)" : step === n ? " (current)" : " (upcoming)"}</span>
                  </span>
                  {i < 2 && (
                    <span className={`${styles.progressConnector} ${step > n ? styles.progressConnectorActive : ""}`} aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </>
        )}

        {submitted ? (
          <div className={styles.successCard}>
            <span className="pennant">You're In The Game</span>
            <h1 className={styles.successTitle}>Thanks, {name.split(" ")[0] || "Champ"}!</h1>
            <p className={styles.successText}>
              We've got your request. Our team will call or text you at {phone} shortly to confirm your free
              estimate.
            </p>
            <a href={business.phoneHref} className="btn btn-primary">
              Or Call Us Now — {business.phoneFormatted}
            </a>
          </div>
        ) : (
          <form className={styles.wizardCard} onSubmit={handleSubmit}>
            {step === 1 && (
              <div className={styles.stepBody}>
                <h1 className={styles.stepTitle}>Is your property in our service area?</h1>
                <p className={styles.stepSub}>
                  We serve {business.address.city} and all of {business.address.region}.
                </p>

                <div className={styles.optionRow}>
                  <button
                    type="button"
                    className={`${styles.wizardOption} ${inServiceArea === true ? styles.wizardOptionActive : ""}`}
                    onClick={() => setInServiceArea(true)}
                  >
                    <span className={styles.wizardOptionTop}>
                      <span className={`${styles.checkbox} ${inServiceArea === true ? styles.checkboxActive : ""}`}>
                        {inServiceArea === true ? "✓" : ""}
                      </span>
                      <span className={styles.optionLabel}>Yes</span>
                    </span>
                    <span className={styles.optionSublabel}>You're in our core coverage area</span>
                  </button>

                  <button
                    type="button"
                    className={`${styles.wizardOption} ${inServiceArea === false ? styles.wizardOptionActive : ""}`}
                    onClick={() => setInServiceArea(false)}
                  >
                    <span className={styles.wizardOptionTop}>
                      <span className={`${styles.checkbox} ${inServiceArea === false ? styles.checkboxActive : ""}`}>
                        {inServiceArea === false ? "✓" : ""}
                      </span>
                      <span className={styles.optionLabel}>No</span>
                    </span>
                    <span className={styles.optionSublabel}>We may still be able to help</span>
                  </button>
                </div>

                <div className={`${styles.tripFeeNotice} ${inServiceArea === false ? styles.tripFeeNoticeOpen : ""}`}>
                  <div className={styles.tripFeeNoticeInner}>
                    A trip fee may apply outside our standard service area. We'll confirm any additional cost
                    before scheduling your job — no surprises.
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className={styles.stepBody}>
                <h1 className={styles.stepTitle}>What are we hauling?</h1>
                <p className={styles.stepSub}>Select all that apply.</p>

                <div className={styles.typeGrid}>
                  {JUNK_TYPES.map((type) => {
                    const active = junkTypes.includes(type.id);
                    return (
                      <button
                        type="button"
                        key={type.id}
                        className={`${styles.wizardOption} ${active ? styles.wizardOptionActive : ""}`}
                        onClick={() => toggleJunkType(type.id)}
                      >
                        <span className={styles.wizardOptionTop}>
                          <span className={`${styles.checkbox} ${active ? styles.checkboxActive : ""}`}>
                            {active ? "✓" : ""}
                          </span>
                          <span className={styles.optionLabel}>{type.label}</span>
                        </span>
                        <span className={styles.optionSublabel}>{type.sublabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className={styles.stepBody}>
                <h1 className={styles.stepTitle}>Almost there</h1>
                <p className={styles.stepSub}>Tell us how to reach you and what you need hauled.</p>

                <div className={styles.field}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={phone}
                    onKeyDown={handlePhoneKeyDown}
                    onChange={handlePhoneChange}
                    onPaste={handlePhonePaste}
                    placeholder="(949) 555-0123"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="details">Job Details</label>
                  <textarea
                    id="details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="A few sentences about what needs to go, access, timing..."
                  />
                </div>
              </div>
            )}

            <div className={styles.wizardCardFooter}>
              {step > 1 ? (
                <button type="button" className="btn btn-outline-navy" onClick={goBack}>
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS && (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={(step === 1 && inServiceArea === null) || (step === 2 && junkTypes.length === 0)}
                  onClick={goNext}
                >
                  Next
                </button>
              )}

              {step === TOTAL_STEPS && (
                <button type="submit" className="btn btn-primary" disabled={!name || phoneDigits.length < 10}>
                  Get Your Quote
                </button>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}

export default GetEstimate;
