import React from "react";
import "../styles/Skills.css";

export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git", "Framer Motion"];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map((skill) => (
          <div key={skill} className="skill-card">{skill}</div>
        ))}
      </div>
    </section>
  );
}
