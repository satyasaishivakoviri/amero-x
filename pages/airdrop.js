import React, { useContext } from "react";

//INTERNAL IMPORT
import {
  Banner,
  Document,
  Footer,
  Header,
  Verify,
  Loader,
  Scrollup,
} from "../components/index";
import { CONTEXT } from "../context/index";

const airdrop = () => {
  const { loader } = useContext(CONTEXT);
  return (
    <div>
      <Header />
      <main>
        <Banner
          title={"Airdrop"}
          type={"Claim"}
          action={"Free Airdrop Tokens"}
          transparent={true}
        />
        <Verify />
        <Document />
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

export default airdrop;
