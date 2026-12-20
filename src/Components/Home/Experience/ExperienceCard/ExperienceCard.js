import React from "react";
import styles from "../../Home.module.css";

export default function ExperienceCard({ org, role, location, duration, brief, detail }) {
  return (
    <article className={styles.entry}>
      <div className={styles.meta}>{duration} · {location}</div>
      <h3>{role}</h3>
      <strong>{org}</strong>
      <p>{brief}</p>
      <details>
        <summary>Role details</summary>
        <p>{detail}</p>
      </details>
    </article>
  );
}
