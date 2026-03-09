import React from 'react'
import { Link } from 'react-router-dom'

const Contect = () => {
    return (
        <div>
            <section className="features">
                <button>  <Link to="/login">Log in</Link></button>

                <div className="feature-box">
                    <div className="card">
                        <h3>Modern Equipment</h3>
                        <p>Latest gym machines and technology.</p>
                    </div>

                    <div className="card">
                        <h3>Expert Trainers</h3>
                        <p>Certified and experienced coaches.</p>
                    </div>

                    <div className="card">
                        <h3>Flexible Schedule</h3>
                        <p>Morning & evening batch available.</p>
                    </div>
                </div>
            </section>


        </div>
    )
}

export default Contect
