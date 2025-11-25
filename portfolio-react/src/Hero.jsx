import React from 'react';
import myPhoto from './images/myPhoto.jpg';
import './hero.css';

const Hero = () => {
    return (
        <section className='section' id='home'>
            <div className='hero-left'>
                <h1 style={{ fontSize: "50px", marginBottom: "10px" }}>
                    Hi, I'm <span style={{ color: "#d4af37" }}>Hiba V</span>

                </h1>
                <h3>MERN Stack Developer|Currently interning at Techolas Technologies</h3>
                <p style={{ maxWidth: "550px", marginTop: "10px" }}>I’m a passionate MERN Stack Developer who loves building powerful, fast and user-friendly web applications. I enjoy turning ideas into full-stack products using MongoDB, Express, React and Node.js, with clean code and smooth UI as my priority.</p>
                <div className='hero-buttons'>
                    <a href="#projects" className='btn'>View My work</a>
                    <a href="#contact" className='btn btn-outline'>Contact Me</a>
                </div>
            </div>

            <div className='hero-right'>
                <img src={myPhoto} alt="MyProfile" className='profile-image' />

            </div>

        </section>
    )
}

export default Hero
