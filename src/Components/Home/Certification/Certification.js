import React from "react";
import styles from "../Home.module.css";

export default function Certification({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Certifications</h2>
      <div>
        <div className={styles.entry}>
          <a href="https://drive.google.com/file/d/1L7cVx7BvtBPwN6FkYp7AHcanDZ6in_L7/view?usp=drivesdk" target="_blank" rel="noreferrer">
            AWS Certified Cloud Practitioner (CLF-C02) ↗
          </a>
        </div>
        <div className={styles.entry}>
          <a href="https://www.credly.com/badges/a5b33058-8f80-4770-a3d9-3e8c0f7253b3/public_url" target="_blank" rel="noreferrer">
            Claude Certified Architect Professional (CCAR-P) ↗
          </a>
        </div>
      </div>
    </section>
  );
}
