// App.jsx
import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import JefkePage from "./pages/JefkePage";
import LeidingPage from "./pages/LeidingPage";
import GroepenPage from "./pages/GroepenPage";
import InschrijvenPage from "./pages/InschrijvenPage";
import UniformPage from "./pages/UniformPage";
import OudercomitéPage from "./pages/OudercomitéPage";
import GDPRPage from "./pages/GDPRPage";
import VerhuurPage from "./pages/VerhuurPage";

// Titel in het browsertabblad per pagina
const paginaTitels = {
  "/": "Scouts Gooreind",
  "/jefke": "Jefke – Scouts Gooreind",
  "/leiding": "Leiding – Scouts Gooreind",
  "/groepen": "Takken – Scouts Gooreind",
  "/inschrijven": "Inschrijven – Scouts Gooreind",
  "/uniform": "Uniform – Scouts Gooreind",
  "/verhuur": "Verhuur – Scouts Gooreind",
  "/oudercomité": "Oudercomité – Scouts Gooreind",
  "/gdpr": "GDPR & reglementen – Scouts Gooreind",
};

// Zet de tabtitel en scrollt bij een nieuwe pagina naar boven
// (of naar het juiste stuk als de link een #anker heeft).
function PaginaWissel() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const pad = decodeURIComponent(pathname).replace(/\/$/, "") || "/";
    document.title = paginaTitels[pad] ?? "Scouts Gooreind";
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const doel = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (doel) {
        doel.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <Router>
      <PaginaWissel />
      <div className="flex min-h-screen flex-col bg-green-900 font-sans text-gray-800">
        <Header />
        <main className="container mx-auto flex-grow px-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jefke" element={<JefkePage />} />
            <Route path="/leiding" element={<LeidingPage />} />
            <Route path="/groepen" element={<GroepenPage />} />
            <Route path="/inschrijven" element={<InschrijvenPage />} />
            <Route path="/uniform" element={<UniformPage />} />
            <Route path="/verhuur" element={<VerhuurPage />} />
            <Route path="/oudercomité" element={<OudercomitéPage />} />
            <Route path="/gdpr" element={<GDPRPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Analytics />
    </Router>
  );
}
