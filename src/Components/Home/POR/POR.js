import React from "react";
import styles from "../Home.module.css";

export default function POR({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Achievements</h2>
      <dl>
        <dt>Smart India Hackathon</dt>
        <dd>Finalist</dd>
        <dt>HackOverFlow coding challenge</dt>
        <dd>Second runner-up</dd>
        <dt>Cloud Computing Cell</dt>
        <dd>Head Coordinator at AKGEC</dd>
        <dt>CodePeak</dt>
        <dd>Open-source contributor to the program run by IIT Patna and IIT Guwahati</dd>
      </dl>
    </section>
  );
}
