import React, { useContext, useEffect, useState } from "react";

//INTERNAL IMPORT
import {
  Header,
  Footer,
  Scrollup,
  Loader,
  Banner,
} from "../components/index";
import Questboard from "../components/Questboard";
import { CONTEXT } from "../context/index";
import { useRouter } from "next/router";

const QuestPage = () => {
  const { loader, address } = useContext(CONTEXT);
  const router = useRouter();

  return (
    <div>
      <Header />
      <main>
        <Banner
          title={"Questboard"}
          type={address ? "Earn" : "Access"}
          action={address ? "Complete Quests for XP & Rewards" : "Connect Wallet to Participate"}
          transparent={true}
        />
        {!address ? (
          <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "20px" }}>
            <h2 style={{ color: "#d4af37" }}>Wallet Connection Required</h2>
            <p style={{ color: "rgba(255,255,255,0.6)" }}>Please connect your wallet to access quests and earn rewards.</p>
          </div>
        ) : (
          <Questboard user={{ walletAddress: address }} />
        )}
      </main>
      <Footer />

      {loader && (
        <div className="new_loader">
          <Loader />
        </div>
      )}
      <Scrollup />
    </div>
  );
};

export default QuestPage;
