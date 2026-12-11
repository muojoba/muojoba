import { createRoot } from "react-dom/client";
import Nvbr from "../cmpnts/nvbr.js";
import { Form } from "../cmpnts/frm.js";
import { Footer } from "../cmpnts/futr.js";
import "../styl/_global.css";
import "../styl/main.css";

function Main() {
  return (
    <>
      <Nvbr />
      <Form />
      <Footer />
    </>
  );
}

