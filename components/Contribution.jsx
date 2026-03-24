import React, { useContext } from "react";
import Link from "next/link";

//INTERNAL IMPORT
import { CONTEXT } from "../context/index";

const Contribution = () => {
  const { address, connect, allUers } = useContext(CONTEXT);

  const totalClaims = allUers ? allUers.length : 0;
  const TARGET_CLAIMS = 10000; // Assuming a target of 10,000 claims

  // Add a small base percentage (e.g. 1%) so the bar is visible even with 0 or few claims
  const calculatedPercentage = totalClaims > 0 ? (totalClaims / TARGET_CLAIMS) * 100 : 0;
  const displayPercentage = calculatedPercentage > 0 ? calculatedPercentage.toFixed(2) : "0.00";

  return (
    <section id="contribution" className="contribution-area pt-130 pb-130">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="contribution-title">
              <h2 className="title">
                <span>{totalClaims}</span> Airdrops Claimed
              </h2>
            </div>
            <div className="progress-wrap">
              <ul className="list-wrap">
                <li>Phase 1</li>
                <li>Phase 2</li>
                <li>Phase 3</li>
              </ul>
              <div
                className="progress"
                role="progressbar"
                aria-label="Amero X Airdrop Progress"
                aria-valuenow={calculatedPercentage}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div className="progress-bar" style={{ width: `${Math.max(calculatedPercentage, 1)}%` }}></div>
              </div>
              <h6 className="progress-title">
                {displayPercentage}% target reached <span>1 AMX = 1 USDC = 1 USD</span>
              </h6>
            </div>
            <div className="contribution-btn">
              <Link href="/whitepaper" className="btn btn-two">
                Institutional Whitepaper
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="contribution-shape-wrap">
        <img
          src="assets/img/images/contribution_shape01.png"
          alt=""
          className="alltuchtopdown"
        />
        <img
          src="assets/img/images/contribution_shape02.png"
          alt=""
          className="leftToRight"
        />
      </div>
    </section>
  );
};

export default Contribution;
