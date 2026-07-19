import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// context 1:create context
// context 2
import { MyProvider } from "./context/index.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* wrap App with MyProvider */}
    <MyProvider>
      <App />
    </MyProvider>
  </StrictMode>,
);
