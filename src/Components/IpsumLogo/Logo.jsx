import React from 'react'
import './Logo.css'
import Logo1 from './img/Logo1.png'
import Logo2 from './img/Logo2.png'
import Logo3 from './img/Logo3.png'
import Logo4 from './img/Logo4.png'
import Logo5 from './img/Logo5.png'
const Logo = () => {
  return (
    <div>
        <div className="logos">
            <div className="container">
                <div className="logos-container">
                    <img src={Logo1} alt="" />
                    <img src={Logo2} alt="" />
                    <img src={Logo3} alt="" />
                    <img src={Logo4} alt="" />
                    <img src={Logo5} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Logo