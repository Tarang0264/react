import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
    return (
        <div>
            <section className="gym">
                <div className="press">
                    <div className="content">
                        <p>Fitness for Everyone</p>
                        <h1>
                            <span className="green">STRONGER</span>
                            <br />
                            EVERYDAY
                        </h1>
                        <button>  <Link to="/singh">Get started</Link></button>
                    </div>
                </div >
            </section >
        </div>
    )
}

export default Home
