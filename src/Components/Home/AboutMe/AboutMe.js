import React from "react";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import { SiGmail, SiLeetcode } from "react-icons/si";
import classes from "./AboutMe.module.css";

const profiles = [
  ["LinkedIn", BsLinkedin, "https://www.linkedin.com/in/harshit-saxena-3365b11ba/"],
  ["GitHub", BsGithub, "https://github.com/harsh-na"],
  ["LeetCode", SiLeetcode, "https://leetcode.com/harsh_na710/"],
  ["Email", SiGmail, "mailto:harshitgalaxy710@gmail.com"],
];

export default function AboutMe({ id }) {
  return (
    <section className={classes.section} id={id}>
      <div>
        <h1>Harshit Saxena</h1>
        <div className={classes.role}>Software Engineer · Full Stack Developer</div>
        <div className={classes.socialContainer}>
          {profiles.map(([name, Icon, href]) => (
            <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noreferrer">
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <div className={classes.rightContainer}>
        <p>
          I’m a Software Engineer I at Hexaware Technologies in Chennai.
          I build and test REST APIs and trace how policy data moves through
          an enterprise insurance platform.
        </p>
        <p>
          I work with Java, Spring Boot, React, Python and FastAPI, and deploy
          applications on AWS. My project Trainlytix uses language
          models to help trainers prepare sessions and generate assessments.
        </p>
        <a className={classes.resumeButton} href={(process.env.PUBLIC_URL || "") + "/Harshit-Saxena-Resume.pdf"} target="_blank" rel="noreferrer">
          View my resume ↗
        </a>
      </div>
    </section>
  );
}
