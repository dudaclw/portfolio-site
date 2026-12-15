import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/geist-mono";
import "./index.css";
import App from "./App";

if ("userAgentData" in navigator) document.documentElement.classList.add("liquid");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
);
