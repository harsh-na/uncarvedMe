import React from "react";
import ProjectCard from "./ProjectCard/ProjectCard";
import styles from "../Home.module.css";

const projects = [
  {
    title: "Trainlytix",
    stack: "Python · FastAPI · MySQL · Generative AI · Prompt engineering",
    brief: "A training operations platform that helps trainers prepare sessions and generate assessments with large language models.",
    detail: "I built 15+ REST APIs across 6+ modules, including batches, sessions, attendance, assessments and resources. I added access controls for three roles and improved backend performance by about 20% by optimizing MySQL queries and API responses.",
    github: "https://github.com/harsh-na/Trainlytix-1",
  },
  {
    title: "SimplyFly",
    stack: "ReactJS · Java · Spring Boot · MySQL · JPA/Hibernate",
    brief: "A flight booking app where travelers can search flights, reserve seats and get e-tickets.",
    detail: "I built 10+ REST APIs for authentication, search, booking, ticketing and dashboards across three user roles. The React single-page interface and JPA database operations reduced average booking latency by about 15%.",
    github: "https://github.com/harsh-na/simply_fly",
  },
];

export default function Projects({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Projects</h2>
      <div>
        {projects.map(project => <ProjectCard key={project.title} {...project} />)}
      </div>
    </section>
  );
}
