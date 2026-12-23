import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/index.css";
import "./styles/services.css";
import ServicesPage from "./components/ServicesPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ServicesPage />
  </StrictMode>,
);
