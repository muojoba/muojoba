import { createRoot } from "react-dom/client";
import Nvbr from "../../cmpnts/nvbr.js";
import ChessModule from "../../cmpnts/chss.js";
import { Footer } from "../../cmpnts/futr.js";
import "../../styl/_global.css";
import "./main.css";
import { NotFound } from "../../cmpnts/404.js";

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
  <NotFound />
}

createRoot(app).render(<Main />);
