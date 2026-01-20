import React from "react";
import "../styles/About.css";

function About() {
  return (
    <section id="about" className="about reveal">
      <h2>About Me</h2>
      <p>
        I’m <strong>Nirankar Gangwar</strong>, a passionate frontend developer focused on
        creating clean, responsive, and visually engaging user interfaces using React JS.
      </p>

      <div className="about-details">
        <p><strong>Qualification:</strong> Bachelor of Computer Application(2022-25) <br/>Currently Persuing Master of Computer Application</p>
        <p><strong>Address:</strong> Bareilly, Uttar Pradesh, India</p>
        <p><strong>Hobbies:</strong> Coding, Designing, Reading, Traveling</p>
      </div>
    </section>
  );
}

export default About;
