import React from "react";
import "./project.css";
import projectImage from './images/projectImage.jpeg';

const Project = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="project-container">
        <div className="project-card">
          <img src={projectImage} alt="project" />

          <div className="project-info">
            <h3>Eclat</h3>
            <p>
              The Eclat project is a simple e-commerce product page used to display product details like image, price, and description.
              It uses JavaScript events and DOM functions to let users select a product and send its details to the next page or cart.
            </p>

            <div className="project-links">
              <a href="https://github.com/hiba-shani/Eclat-project" target="_blank">
                GitHub
              </a>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project