import { createRoot } from "react-dom/client";
import Nvbr from "../cmpnts/nvbr.js";
import ChessModule from "../cmpnts/chss.js";
import { Footer } from "../cmpnts/futr.js";
import "../styl/_global.css";
import "../styl/main.css";

function Main() {
  return (
    <>
      <Nvbr />
      <div className="main">
        <ChessModule username="ojochegbe" />
      </div>
      <Footer />
    </>
  );
}

const app = document.getElementById("app");

if (!app) {
  throw new Error('Missing root element with id "app".');
}

createRoot(app).render(<Main />);
