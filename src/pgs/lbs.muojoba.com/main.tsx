import { createRoot } from "react-dom/client";
import Nvbr from "../../cmpnts/nvbr.js";
import Portfolio from "../../cmpnts/prtfl.js";
import { Footer } from "../../cmpnts/futr.js";
import "../../styl/_global.css";
import "./main.css";

function Labs() {
  return (
    <>
      <Nvbr active="https://labs.muojoba.com" />
      <Portfolio username="muojoba" />
      <Footer />
    </>
  );
}

const app = document.getElementById("app");

if (!app) {
  throw new Error('Missing root element with id "app".');
}

createRoot(app).render(<Labs />);
