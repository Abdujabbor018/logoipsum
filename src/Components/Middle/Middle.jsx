import React from 'react'
import './Middle.css'
import MiddlePng from './img/Content Image.png'
const Middle = () => {
    return (
        <div>
            <div className="middle">
                <div className="container">
                    <div className="middle-container">
                        <div className="middle-texts"
                            data-aos="fade-right"
                            data-aos-anchor="#example-anchor"
                            data-aos-offset="500"
                            data-aos-duration="800">

                            <h1 className="middle-text">
                                In-depth metrics
                            </h1>
                            <p className="middle-info">
                               Accurate, real-time reporting at your fingertips. <br /> Getting data has never been easier.
                            </p>
                            <a href="" className="middle-link">
                                Learn more
                            </a>
                        </div>
                        <img src={MiddlePng} alt=""
                            data-aos="fade-left"
                            data-aos-anchor="#example-anchor"
                            data-aos-offset="500"
                            data-aos-duration="800"></img>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Middle