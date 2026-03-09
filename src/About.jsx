import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <div className="about-page">

            {/* <Navbar /> */}


            <section className="about-hero">
                <h4>LEARN MORE ABOUT US</h4>
                <h1>ABOUT OUR <span>GYM</span></h1>
            </section>

            {/* Who We Are */}
            <section className="about-content">
                <div className="about-img">

                </div>

                <div className="about-text">
                    <h2>Who We Are</h2>
                    <p>
                        We are a professional fitness studio dedicated to transforming
                        lives through health and strength. Our certified trainers help
                        members achieve their fitness goals with personalized programs.
                    </p>
                    <button>DISCOVER MORE</button>
                </div>
            </section>


        </div>
    )
}

export default About
