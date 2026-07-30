import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { LoadingProvider } from "./context/loadingContext.tsx";
import { SectionProvider } from "./context/sectionContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LoadingProvider>
        <Routes>
          <Route
            path="/*"
            element={
              <SectionProvider>
                <App />
              </SectionProvider>
            }
          />
        </Routes>
      </LoadingProvider>
    </BrowserRouter>
  </StrictMode>,
);
