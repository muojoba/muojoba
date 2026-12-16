import { createRoot } from "react-dom/client";
import NotFound from "../../cmpnts/404.js";
import "../../styl/_global.css";

export default function NotFoundPage() {
  return <NotFound />;
}

const app = document.getElementById("app");

if (!app) {
  throw new Error('Missing root element with id "app".');
  <NotFoundPage />;
}

createRoot(app).render(<NotFoundPage />);