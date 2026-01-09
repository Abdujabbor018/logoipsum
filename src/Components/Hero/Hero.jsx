import React from 'react'
import './Hero.css'
import HeroImg from './img/Content Image 02.png'
const Hero = () => {
  return (
    <div>
        <div className="hero">
            <div className="container">
                <div className="hero-container">
                   <img src={HeroImg} alt="" 
                    data-aos="fade-right"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="800"></img>
                   
                   <div className="hero-texts" 
                    data-aos="fade-left"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="800">
                   
                    <h1 className="hero-text">
                        Subscription index
                    </h1>
                    <p className="hero-info">
A daily dataset to keep you up to date on <br /> subscription market trends and what's happening in <br /> your vertical.
                    </p>
                    <a href="" className="hero-link">
                        Learn more
                    </a>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero