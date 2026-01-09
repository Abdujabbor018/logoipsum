import React from 'react'
import './Content.css'
import icon1 from './img/Icon 001.png'
import icon2 from './img/Icon 002.png'
import icon3 from './img/Icon 003.png'
const Content = () => {
    return (
        <div>
            <div className="content">
                <div className="container">
                    <div className="content-container">
                        <div className="card">
                            <img src={icon1} alt="" />
                            <h4 className="card-name">
                                Benchmakers
                            </h4>
                            <p className="card-info">
                                See how you stack up against comparable <br /> companies in similar stages.
                            </p>
                        </div>
                        <div className="card">
                            <img src={icon2} alt="" />
                            <h4 className="card-name">
                                Pricing Audit
                            </h4>
                            <p className="card-info">
                                Benchmark the health of your monetization <br /> and pricing strategy.
                            </p>
                        </div>
                        <div className="card">
                            <img src={icon3} alt="" />
                            <h4 className="card-name">
                                Retention Audit
                            </h4>
                            <p className="card-info">
                                Audit where revenue leakage exists and <br /> where you can increase retention.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Content