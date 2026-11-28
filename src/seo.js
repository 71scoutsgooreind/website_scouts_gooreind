// src/seo.js
// Eén plek voor de zoekmachinegegevens van elke pagina.
// Wordt gebruikt door de site zelf (App.jsx) én door scripts/prerender-seo.mjs,
// dat bij elke build per pagina een HTML-bestand met deze gegevens maakt.
// Nieuwe pagina? Voeg hier een regel toe, dan staat ze ook in de sitemap.

export const SITE_URL = "https://www.scoutsgooreind.com";
export const SITE_NAME = "Scouts Gooreind";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const paginas = [
  {
    pad: "/",
    titel: "Scouts Gooreind – Scouts en Gidsen 71ste St.-Jozef in Wuustwezel",
    beschrijving:
      "Scouts Gooreind (71ste St.-Jozef) is de scoutsgroep van Gooreind, Wuustwezel. Spel, avontuur en kampen voor kinderen en jongeren van het 1ste leerjaar tot het 6de middelbaar.",
    prioriteit: "1.0",
  },
  {
    pad: "/groepen",
    titel: "Takken: kapoenen tot jins – Scouts Gooreind",
    beschrijving:
      "Ontdek de takken van Scouts Gooreind: kapoenen, welka's, wolven, jonggivers, givers en jins. Per leeftijd uitgelegd, van het 1ste leerjaar tot het 6de middelbaar.",
    prioriteit: "0.9",
  },
  {
    pad: "/inschrijven",
    titel: "Inschrijven en lidgeld – Scouts Gooreind",
    beschrijving:
      "Je kind inschrijven bij Scouts Gooreind? Lees hoe inschrijven werkt, wat het lidgeld kost en hoe lidgeld op maat werkt.",
    prioriteit: "0.9",
  },
  {
    pad: "/verhuur",
    titel: "Scoutslokalen huren in Gooreind (Wuustwezel) – Scouts Gooreind",
    beschrijving:
      "Huur de scoutslokalen van Scouts Gooreind in Wuustwezel voor een weekend of kamp: tot 45 slaapplaatsen, terrein van ongeveer 1 hectare, bossen op 500 meter. Bekijk prijzen en beschikbaarheid.",
    prioriteit: "0.9",
  },
  {
    pad: "/jefke",
    titel: "Jefke: activiteitenkalender – Scouts Gooreind",
    beschrijving:
      "Het Jefke van Scouts Gooreind: alle activiteiten van elke tak voor de komende maanden. Bekijk of download het hier.",
    prioriteit: "0.8",
  },
  {
    pad: "/leiding",
    titel: "Leiding en groepsleiding – Scouts Gooreind",
    beschrijving:
      "Maak kennis met de leiding van Scouts Gooreind: groepsleiding, zorgpersonen en de leiding van elke tak.",
    prioriteit: "0.7",
  },
  {
    pad: "/uniform",
    titel: "Uniform en scoutshemd – Scouts Gooreind",
    beschrijving:
      "Welk uniform dragen de leden van Scouts Gooreind en waar koop je een scoutshemd, das en kentekens?",
    prioriteit: "0.6",
  },
  {
    pad: "/oudercomité",
    titel: "Oudercomité – Scouts Gooreind",
    beschrijving:
      "Het oudercomité van Scouts Gooreind steunt de groep bij de openscoutsdag, breugelavond, BBQ, klusdagen en de verhuur van de lokalen. Word ook lid!",
    prioriteit: "0.5",
  },
  {
    pad: "/gdpr",
    titel: "Privacy, GDPR en reglementen – Scouts Gooreind",
    beschrijving:
      "Het privacybeleid (GDPR), het alcohol-, tabak- en drugsbeleid en de reglementen van Scouts Gooreind.",
    prioriteit: "0.3",
  },
];

export const nietGevonden = {
  titel: "Pagina niet gevonden – Scouts Gooreind",
  beschrijving: "Deze pagina bestaat niet (meer) op de website van Scouts Gooreind.",
};

export function zoekPagina(pathname) {
  let pad = pathname;
  try {
    pad = decodeURIComponent(pathname);
  } catch {
    // ongeldige URL-codering: gebruik het pad zoals het is
  }
  pad = pad.replace(/\/+$/, "") || "/";
  return paginas.find((p) => p.pad === pad) ?? null;
}

// Canonieke URL met correcte codering (bv. oudercomit%C3%A9)
export function canoniekeUrl(pad) {
  return SITE_URL + (pad === "/" ? "/" : encodeURI(pad));
}
