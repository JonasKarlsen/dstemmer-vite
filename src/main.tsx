import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";
import { MediaPage } from "./pages/MediaPage";
import "./styles/global.css";
import "./styles/site.css";

const page = window.location.pathname.split("/").filter(Boolean).at(-1);
const App =
  page === "media"
    ? MediaPage
    : page === "om-oss"
      ? AboutPage
      : HomePage;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
