import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
// rename while import
import App from "./AppRank.jsx";
import "./assets/index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename="/common/rank">
    <App />
  </BrowserRouter>
);
