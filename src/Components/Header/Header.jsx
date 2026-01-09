import React from 'react'
import Arrow from './img/Down Arrow.png'
import HeaderImg from './img/Hero 3D.png'
import './Header.css'

const Header = () => {
  return (
    <div>
      <div className="header">
        <div className="container">
          <div className="header-container">
            <div className="header-texts" data-aos="fade-right"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="800">
              <h1 className="header-text">
                Grow your <br />
                subscription <br />
                business
              </h1>
              <p className="header-info">
                Outcome-centered products that reduce <br /> churn, optimize pricing, and grow your <br /> subscription business end-to-end.
              </p>
              <div className="header-buttons">
                <button className='header-button1'>
                  <span class="transition"></span>
                  <span class="gradient"></span>
                  <span class="label">Get Started</span>
                </button>
                <a href="#" className="scroll-arrow">
  <img src={Arrow} alt="scroll down" />
</a>
              </div>
            </div>
            <img src={HeaderImg} alt="" data-aos="fade-left"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="800"></img>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header