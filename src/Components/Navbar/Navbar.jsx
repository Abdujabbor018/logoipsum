import React from 'react'
import './Navbar.css'
import Logo from './img/logo.png'
const Navbar = () => {
  return (
    <div>
        <div className="navbar">
            <div className="container">
                <div className="navbar-container">
                    <img src={Logo} alt="" />
                    <ul className="navbar-list">
                        <li className="navbar-item">
                            <a href="#" className="navbar-link">
                                Home
                            </a>
                        </li>
                        <li className="navbar-item">
                            <a href="" className="navbar-link">
Features
                            </a>
                        </li>
                        <li className="navbar-item">
                            <a href="#pricing" className="navbar-link">
Pricing
                            </a>
                        </li>
                        <li className="navbar-item">
                            <a href="" className="navbar-link">
Blog
                            </a>
                        </li>
                    </ul>
                    <button className="navbar-button">
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar