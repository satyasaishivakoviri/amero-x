import React from "react";

const Hero = () => {
  return (
    <section
      className="banner-area banner-bg luxury-hero"
    >
      <div className="hero-glow-layer"></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="banner-content text-center">
              <h2 className="title animate-fade-in-up">
                AMERO X: The Institutional Standard <br />
                <span>for Decentralized Capital</span>
              </h2>
              <p className="animate-fade-in-up delay-200">
                A high-performance hybrid liquidity hub engineered for absolute sovereignty,
                <br />
                institutional-grade P2P settlement, and real-yield derivatives.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="banner-scroll-down animate-fade-in-up delay-400">
        <a href="#contribution" className="section-link">
          <span></span>
          <span></span>
          <span></span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
