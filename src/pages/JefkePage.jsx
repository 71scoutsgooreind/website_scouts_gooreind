// src/pages/JefkePage.jsx
import React from "react";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import jefkePdf from "../assets/pdfs/jefke-november-februari.pdf";

// Nieuw Jefke? Zet de PDF in src/assets/pdfs, pas de import hierboven aan
// en verander de periode hieronder.
const huidigJefke = {
  periode: "november – februari",
  bestand: jefkePdf,
  downloadNaam: "Jefke november-februari.pdf",
};

export default function JefkePage() {
  return (
    <div className="py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-green-50 sm:text-5xl md:text-6xl">
          Activiteiten
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-green-100">
          In het Jefke vind je alle activiteiten van elke tak voor de komende
          maanden.
        </p>
      </div>

      <section
        id="jefke"
        className="my-12 rounded-xl bg-green-50 p-6 shadow-lg sm:p-8"
      >
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-green-800">
            Huidig Jefke
          </span>
          <h2 className="text-3xl font-bold text-green-900">
            Jefke {huidigJefke.periode}
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={huidigJefke.bestand}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white shadow-md transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-400"
            >
              <FaExternalLinkAlt className="h-4 w-4" aria-hidden="true" />
              Openen
            </a>
            <a
              href={huidigJefke.bestand}
              download={huidigJefke.downloadNaam}
              className="inline-flex items-center gap-2 rounded-full border-2 border-green-600 bg-white px-6 py-3 font-bold text-green-700 shadow-sm transition hover:bg-green-100 focus:outline-none focus:ring-4 focus:ring-green-400"
            >
              <FaDownload className="h-4 w-4" aria-hidden="true" />
              Downloaden
            </a>
          </div>
        </div>

        {/* Op computer: het Jefke meteen in de pagina tonen */}
        <div className="mx-auto hidden aspect-[4/5] max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-lg shadow-lg md:block">
          <object
            data={huidigJefke.bestand}
            type="application/pdf"
            width="100%"
            height="100%"
            aria-label={`Jefke ${huidigJefke.periode}`}
          >
            <div className="border-l-4 border-green-600 bg-white p-4 text-gray-700">
              <p>
                Je browser kan het Jefke hier niet tonen.{" "}
                <a
                  href={huidigJefke.bestand}
                  className="font-bold text-green-700 hover:underline"
                >
                  Open het Jefke in een nieuw tabblad.
                </a>
              </p>
            </div>
          </object>
        </div>
      </section>
    </div>
  );
}
