import React from "react";
import { useSelector } from "react-redux";
import AboutMe from "./AboutMe/AboutMe";
import Education from "./Education/Education";
import Experience from "./Experience/Experience";
import Skills from "./Skills/Skills";
import Projects from "./Projects/Projects";
import POR from "./POR/POR";
import Certification from "./Certification/Certification";
import styles from "./Home.module.css";

export default function Home() {
  const compact = useSelector(state => state.filterSlice.filter);
  return (
    <main className={compact ? styles.compact : undefined}>
      <AboutMe id="About" />
      <Experience id="Experience" />
      <Projects id="Projects" />
      <Skills id="Skills" />
      <Certification id="Certifications" />
      <POR id="Achievements" />
      <Education id="Education" />
    </main>
  );
}
