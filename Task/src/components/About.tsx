import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About <span>CodePaila</span></h2>
          <p>
            At <strong>CodePaila</strong>, we build digital experiences that drive growth and innovation.
            Our team of passionate developers, designers, and engineers deliver Websites
            for clients around Nepal.
          </p>
          <p>
            Since our founding in 2024, we’ve partnered with companies — from startups to enterprises —
            helping them modernize technology.
          </p>
          <div className="about-stats">
            <div className="stat">
              <h3>20+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="stat">
              <h3>7</h3>
              <p>Expert Developers</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="about-image">
          <img
            src="./src/assets/codepaila.png"
            alt="Tech team collaborating"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
