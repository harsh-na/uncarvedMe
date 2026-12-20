import React from "react";
import ExperienceCard from "./ExperienceCard/ExperienceCard";
import styles from "../Home.module.css";

const roles = [
  {
    org: "Hexaware Technologies",
    role: "Software Engineer I",
    location: "Chennai, Tamil Nadu",
    duration: "March 2025 – Present",
    brief: "I develop and validate REST APIs, SQL data flows and business workflows across 10+ policy lifecycle modules for an enterprise insurance platform.",
    detail: "I investigate production issues with teams across the platform, using SQL checks and API tests to verify that policy data stays consistent between services.",
  },
  {
    org: "Amiti Software Technologies",
    role: "Software Developer",
    location: "Bengaluru, Karnataka",
    duration: "January 2025 – March 2025",
    brief: "I built reusable, responsive interface components with React, Stencil.js and TypeScript.",
    detail: "I implemented REST APIs in Spring Boot with input validation and CRUD operations, connecting them to MySQL through JPA and Hibernate.",
  },
  {
    org: "Hexaware Technologies",
    role: "Software Engineering Trainee",
    location: "Remote",
    duration: "August 2024 – December 2024",
    brief: "I built a flight management system with Java and Spring Boot microservices, including 10+ REST APIs for authentication, flight search and booking.",
    detail: "I implemented database operations across 5+ business modules using JPA and MySQL and connected the APIs to a responsive React single-page app.",
  },
];

export default function Experience({ id }) {
  return (
    <section id={id} className={styles.section}>
      <h2>Experience</h2>
      <div>
        {roles.map(role => <ExperienceCard key={role.duration} {...role} />)}
      </div>
    </section>
  );
}
