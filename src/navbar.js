import React, { useEffect } from "react";
import "./AboutSection.css";

export default function AboutSection() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const handleScroll = () => {
      revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) el.classList.add("active");
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="about">
      <div className="glow cyan"></div>
      <div className="glow indigo"></div>

      <h2 className="reveal">About Me</h2>
      <h3 className="reveal">
        Designing the <span>Future</span> of Web Experience
      </h3>
      <p className="reveal">
        I’m a creative web developer passionate about crafting{" "}
        <span className="cyan">immersive</span>,{" "}
        <span className="indigo">interactive</span>, and visually{" "}
        <span className="cyan">stunning</span> experiences. Combining futuristic
        design and clean code to make the web feel alive.
      </p>

      <div className="cards">
        <div className="card reveal">
          <h4>👨‍💻 Experience</h4>
          <p>
            3+ years building responsive & dynamic websites with modern
            frameworks.
          </p>
        </div>

        <div className="card reveal">
          <h4 className="indigo">🎨 Design Vision</h4>
          <p>
            Creating digital aesthetics that merge beauty, motion, and
            usability.
          </p>
        </div>

        <div className="card reveal">
          <h4>🚀 Tech Stack</h4>
          <p>HTML · CSS · JavaScript · React · UI/UX</p>
        </div>
      </div>
    </section>
  );
}
