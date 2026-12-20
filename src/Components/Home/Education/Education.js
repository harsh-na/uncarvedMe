import React from "react";
import styles from "../Home.module.css";

export default function Education({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Education</h2>
      <div>
        <article className={styles.entry}>
          <div className={styles.meta}>November 2020 – July 2024 · Ghaziabad, Uttar Pradesh</div>
          <h3>Ajay Kumar Garg Engineering College</h3>
          B.Tech in Computer Science and Information Technology · CGPA 7.8
        </article>
        <article className={styles.entry}>
          <div className={styles.meta}>March 2019 · Kanpur, Uttar Pradesh</div>
          <h3>U.P. Kirana Seva Samiti Vidyalaya</h3>
          ISC (Class 12) · 85.5%
        </article>
      </div>
    </section>
  );
}
