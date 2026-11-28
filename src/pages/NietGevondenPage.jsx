// src/pages/NietGevondenPage.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function NietGevondenPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight text-green-50 sm:text-5xl">
        Pagina niet gevonden
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-green-100">
        Deze pagina bestaat niet (meer). Misschien vind je wat je zoekt via het
        menu of op de startpagina.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-green-50 px-6 py-3 font-bold text-green-900 shadow-md transition hover:bg-green-100"
      >
        Naar de startpagina
      </Link>
    </div>
  );
}
