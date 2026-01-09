import React, { useState } from 'react'; // Bitta qatorda React va useState
import './Pricing.css';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(true);

    return (
        <div>
            <div className="pricing">
                <div className="container">
                    <div className="pricing-container" id='pricing'>
                        <div className="pricing-top">
                            <h1 className="pricing-text" data-aos="fade-right"
                                data-aos-anchor="#example-anchor"
                                data-aos-offset="500"
                                data-aos-duration="800">
                                Get the right plan <br /> for future product.
                            </h1>
                            <div className="pricing-buttons"
                                data-aos="fade-left"
                                data-aos-anchor="#example-anchor"
                                data-aos-offset="500"
                                data-aos-duration="800">

                                <div className={`selection-slider ${isYearly ? 'left' : 'right'}`}></div>

                                <button
                                    className={`pricing-btn ${isYearly ? 'active' : ''}`}
                                    onClick={() => setIsYearly(true)}
                                >
                                    Yearly
                                </button>

                                <button
                                    className={`pricing-btn ${!isYearly ? 'active' : ''}`}
                                    onClick={() => setIsYearly(false)}
                                >
                                    Monthly
                                </button>
                            </div>
                        </div>
                        <div className="pricing-bottom">
                            <div className="pricing-card">
                                <p className="pricing-card-name">
Starter
                                </p>
                                <h1 className="card-price">
Free
                                </h1>
                                <p className="card-status">
1 Website
                                </p>
                                <p className="card-storage">
5 GB Hoisting
                                </p>
                                <p className="card-limit">
Limited support
                                </p>  
                                <button className="card-button">
Get Started
                                </button>
                            </div>
                            <div className="pricing-card">
                                <p className="pricing-card-name">
Premium
                                </p>
                                <h1 className="card-price">
$29/<span className='month'>month</span>
                                </h1>
                                <p className="card-status">
10 Website
                                </p>
                                <p className="card-storage">
15 GB Hoisting
                                </p>
                                <p className="card-limit">
Premium support
                                </p>  
                                <button className="card-button">
Get Started
                                </button>
                            </div>
                            <div className="pricing-card">
                                <p className="pricing-card-name">
Enterprise
                                </p>
                                <h1 className="card-price">
$49/<span className='month'>month</span>
                                </h1>
                                <p className="card-status">
Unlimited Website
                                </p>
                                <p className="card-storage">
50 GB Hoisting
                                </p>
                                <p className="card-limit">
Premiums s  upport
                                </p>  
                                <button className="card-button">
Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;