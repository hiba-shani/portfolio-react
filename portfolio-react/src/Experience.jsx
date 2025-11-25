import React from "react";
import "./experience.css";

const Experience = () => {
    return (
        <section className="experience-section" id="experience">

            <h2 className="exp-title">Professional Journey</h2>
            {/* <p className="exp-subtitle">My current internship and learning experience</p> */}

            <div className="exp-card">

                <div className="exp-header">
                    <h3 className="job-title">MERN Stack Intern</h3><br/>
                    <span className="duration">June 2025 – Present</span>
                </div><br/>

                <h4 className="company-name">Techolas Technologies – Calicut</h4><br/>

                <p className="exp-description">
                    Developing and maintaining front-end components using HTML, CSS,
                    JavaScript, and React. Building responsive and user-friendly interfaces
                    with clean, optimized code.
                </p><br/><br/>

                <h4 className="key-title">Key Responsibilities:</h4><br/>

                <ul className="exp-list">
                    <li>Developed and maintained front-end components using HTML, CSS, JS, and React.</li>
                    <li>Built responsive and user-friendly interfaces with clean, optimized code.</li>
                    <li>Worked closely with designers to translate UI/UX concepts into functional interfaces.</li>
                    <li>Gained hands-on experience in real client projects using modern MERN stack practices.</li>
                </ul>

                <div className="exp-skills">
                    <span>HTML5</span><br/>
                    <span>CSS3</span><br/>
                    <span>JavaScript</span><br/>
                    <span>React</span><br/>
                </div>

            </div>
        </section>
    );
};

export default Experience;