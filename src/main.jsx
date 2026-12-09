import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./i18n.js";

// Restore the visitor's saved theme before rendering.
const savedTheme = localStorage.getItem("portfolio-theme");

document.documentElement.dataset.theme =
  savedTheme === "light" ? "light" : "dark";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
