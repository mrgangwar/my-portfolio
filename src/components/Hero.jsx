import React from "react";
import "../styles/Hero.css";
import profilePic from "../assets/profile.jpg";
import resume from "../assets/NIRANKAR_GANGWAR_RESUME.pdf";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        {/* ==== Left Side (Text) ==== */}
        <div className="hero-text">
          <h1>Hey, I am Nirankar Gangwar</h1>
          <p>
            I’m a frontend developer passionate about creating modern, elegant,
            and fully responsive web experiences using React and JavaScript.
          </p>

          <div className="hero-buttons">
            <a href={resume} className="btn primary" download>
  Download CV
</a>
            <a href="#projects" className="btn secondary">
              My Work
            </a>
          </div>

          <div className="social-icons">
            <a href="https://www.linkedin.com/in/nirankargangwar?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href=" https://share.google/fyDulNUctIU1uXctd " target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/mr_gangwar_3?igsh=MXQ5bWl3czI1OTYxZw==" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="#contact">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* ==== Right Side (Image) ==== */}
        <div className="hero-image">
          <img src={profilePic} alt="Nirankar" className="profile-pic" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
