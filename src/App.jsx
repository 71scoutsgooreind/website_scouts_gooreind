// App.jsx
import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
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
import NietGevondenPage from "./pages/NietGevondenPage";
import { zoekPagina, nietGevonden, canoniekeUrl } from "./seo";

// Zet of maakt een <meta>- of <link>-tag in de <head>
function zetHeadTag(selector, maak, attribuut, waarde) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = maak();
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribuut, waarde);
}

function zetMeta(sleutel, waarde, soort = "name") {
  zetHeadTag(
    `meta[${soort}="${sleutel}"]`,
    () => {
      const m = document.createElement("meta");
      m.setAttribute(soort, sleutel);
      return m;
    },
    "content",
    waarde
  );
}

// Zet titel, beschrijving en canonieke link van de pagina en scrollt bij
// een nieuwe pagina naar boven
// (of naar het juiste stuk als de link een #anker heeft).
function PaginaWissel() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const pagina = zoekPagina(pathname);
    const gegevens = pagina ?? nietGevonden;
    document.title = gegevens.titel;
    zetMeta("description", gegevens.beschrijving);
    zetMeta("og:title", gegevens.titel, "property");
    zetMeta("og:description", gegevens.beschrijving, "property");
    zetMeta("robots", pagina ? "index, follow" : "noindex");
    if (pagina) {
      const url = canoniekeUrl(pagina.pad);
      zetMeta("og:url", url, "property");
      zetHeadTag(
        'link[rel="canonical"]',
        () => {
          const l = document.createElement("link");
          l.setAttribute("rel", "canonical");
          return l;
        },
        "href",
        url
      );
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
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

// De volledige site zonder router, zodat dezelfde inhoud ook tijdens de build
// als HTML kan worden opgebouwd (zie src/entry-server.jsx).
export function AppInhoud() {
  return (
    <>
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
            <Route path="*" element={<NietGevondenPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppInhoud />
    </Router>
  );
}
