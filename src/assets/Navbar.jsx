import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from '../Home'
// import Contect from '../Contect'
import About from '../About'
import more from '../More'
// import './App.css'
import './Navbar.css'
import './about.css'
import Contect from './Contect'
import Sing from './Sing'
import Login from './Login'


const Navbar = () => {
    return (
        <BrowserRouter>
            <>


                <nav className="nav">
                    <div className="logo">GYMSICK</div>
                    <ul>
                        <Link to="/">HOME</Link>

                        <Link to="/about">ABOUT</Link>

                        <Link to="/contact">CONTECT</Link>

                        <Link to="/more">More</Link>
                    </ul>
                </nav>
                <Routes>

                    <Route path='/' element={<Home />}></Route>
                    <Route path='/about' element={<About />}></Route>
                    <Route path='/contact' element={<Contect />}></Route>
                    <Route path='/singh' element={<Sing />}></Route>
                    <Route path='/login' element={< Login />}></Route>
                </Routes>


            </>
        </BrowserRouter >
    )
}

export default Navbar
