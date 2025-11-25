import React from 'react'

import "./about.css";

const About = () => {
    return (
        <section className="about-section" id="about">

            {/* Left Side */}
            <div className="about-info">
                <h2 className="title">About Me</h2>
                <p className="about-para">
                    I'm a passionate MERN Stack Developer currently doing my internship.
                    I hold an MSc in Computer Science and a BSc in Mathematics, which helps
                    me approach web development with strong logic and problem-solving skills.
                </p>

                <p className="about-para">
                    I enjoy building modern, responsive and user-friendly web applications.
                    My goal is to create meaningful digital experiences using MongoDB,
                    Express, React, and Node.js.
                </p>

                <a href="/HIBA-V-Resume.pdf" className="resume-btn" download="HIBA-V-Resume.pdf">Download Resume</a>
            </div>

            {/* Right Side */}
            <div className="skill-wrapper">
                <h3 className="skill-heading">My Skills</h3>

                <div className="skill-container">

                    <div className="skill-box">
                        <h4>Frontend</h4>
                        <p>HTML5, CSS3</p>
                        <p>JavaScript (ES6+)</p>
                        <p>React.js</p>
                    </div>

                    <div className="skill-box">
                        <h4>Backend</h4>
                        <p>Node.js</p>
                        
                    </div>

                    <div className="skill-box">
                        <h4>Soft Skills</h4>
                        <p>communication</p>
                        <p>Team work</p>
                        <p>Problem solving</p>
                        <p>Time Management</p>

                       
                    </div>

                    <div className="skill-box">
                        <h4>Tools</h4>
                        <p>Git</p>
                        <p>GitHub</p>
                    </div>

                </div>
            </div>

        </section>
    );
};

export default About;