import React from "react";
import { BsGithub } from "react-icons/bs";
import styles from "../../Home.module.css";

export default function ProjectCard({ title, stack, brief, detail, github }) {
  return (
    <article className={styles.entry}>
      <h3>{title}</h3>
      <div className={styles.meta}>{stack}</div>
      <p>{brief}</p>
      <details>
        <summary>Implementation and results</summary>
        <p>{detail}</p>
      </details>
      <a href={github} target="_blank" rel="noreferrer" aria-label={title + " on GitHub"}>
        <BsGithub /> View on GitHub
      </a>
    </article>
  );
}
