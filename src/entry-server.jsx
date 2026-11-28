// src/entry-server.jsx
// Wordt enkel tijdens de build gebruikt: bouwt de HTML van elke pagina op,
// zodat zoekmachines en deelvoorbeelden de inhoud zien zonder JavaScript.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppInhoud } from "./App.jsx";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppInhoud />
    </StaticRouter>
  );
}
