import React from "react";
import styles from "../Home.module.css";

const skills = {
  Languages: "Java, Python, JavaScript, C, C++",
  "Frameworks and services": "Spring Boot, ReactJS, FastAPI, Node.js, Express.js, REST APIs, microservices",
  "Data and persistence": "SQL, MySQL, MongoDB, JPA, Hibernate",
  "Cloud and tools": "AWS, Git, GitHub, Playwright, Jira",
  "Generative AI": "Prompt engineering, LLM integration",
  "Computer science": "Data structures and algorithms, object-oriented programming, database management systems, operating systems",
  "Professional skills": "Leadership, problem solving, communication, collaboration, analytical thinking, time management",
};

export default function Skills({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Skills</h2>
      <dl>
        {Object.entries(skills).map(([category, items]) => (
          <React.Fragment key={category}>
            <dt>{category}</dt>
            <dd>{items}</dd>
          </React.Fragment>
        ))}
      </dl>
    </section>
  );
}
