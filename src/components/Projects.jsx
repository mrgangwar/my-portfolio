import React from "react";
import "../styles/Projects.css";
import shopsyraaImg from "../assets/Shopsyraa.png";
import portfolioImg from "../assets/Portfolio.png";
import calloneImg from "../assets/CallOne.png";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built with React & CSS.",
      image: portfolioImg,
      link: "https://nirankargangwar.netlify.app/",
      // label: "Nirankar Portfolio Website",
    },
    {
      title: "E-Commerce UI",
      desc: "Responsive store interface using Next.js.",
      image: shopsyraaImg,
      link: "https://shopsyra-ulki.vercel.app/login?callbackUrl=https%3A%2F%2Fshopsyra-ulki.vercel.app%2F",
      // label: "Shopsyraa E-commerce Website",
    },
    {
      title: "CallOne App",
      desc: "Real-time calling web-app .",
      image: calloneImg,
      link: "https://github.com/mrgangwar/CallOne",
      // label: "Weather App – GitHub Repository",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((p) => (
          <div key={p.title} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            {/* 👇 Ab tino projects ke liye */}
            {p.image && (
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <img
                  src={p.image}
                  alt={p.label}
                  className="project-image"
                />
                <p className="project-text">{p.label}</p>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
