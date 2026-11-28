import React from "react";
import trooperImage from "../assets/images/algemeen/Trooper.avif";
import heroImage from "../assets/images/algemeen/GROEPSFOTO.avif";
import {
  FaBeer,
  FaBicycle,
  FaBolt,
  FaBreadSlice,
  FaCalculator,
  FaCoffee,
  FaCut,
  FaDumbbell,
  FaGlassCheers,
  FaHardHat,
  FaHotel,
  FaLightbulb,
  FaPalette,
  FaPrescriptionBottleAlt,
  FaShoppingBasket,
  FaSpa,
  FaTruck,
  FaUtensils,
  FaWineBottle,
  FaHandshake,
} from "react-icons/fa";

const sponsors = [
  { naam: "Carrefour market Gooreind", activiteit: "Supermarkt", icoon: FaShoppingBasket },
  { naam: "Fitness Martinique", activiteit: "Fitness", icoon: FaDumbbell },
  { naam: "Gooreind Pharma", activiteit: "Apotheek", icoon: FaPrescriptionBottleAlt },
  { naam: "HLB Belgium", activiteit: "Accountancy", icoon: FaCalculator },
  { naam: "Transport Van Aperen", activiteit: "Transport", icoon: FaTruck },
  { naam: "Studio Vero", activiteit: "Grafische studio", icoon: FaPalette },
  { naam: "Fietsen Rombouts", activiteit: "Fietsenmaker", icoon: FaBicycle },
  { naam: "Kochsegoed", activiteit: "Lunchcafé", icoon: FaCoffee },
  { naam: "Kolibrie Creaties", activiteit: "Creatief bureau", icoon: FaLightbulb },
  { naam: "KOBRE", activiteit: "Elektriciteitswerken", icoon: FaBolt },
  { naam: "VVH & P", activiteit: "Accountancy", icoon: FaCalculator },
  { naam: "FiduFin", activiteit: "Boekhouding & belastingadvies", icoon: FaCalculator },
  { naam: "Apotheek Dorien Olyslager", activiteit: "Apotheek", icoon: FaPrescriptionBottleAlt },
  { naam: "Kapsalon Jaras", activiteit: "Kapsalon", icoon: FaCut },
  { naam: "Bouwadvies PV", activiteit: "Bouwadvies & keuringen", icoon: FaHardHat },
  { naam: "Il Divino di Milano", activiteit: "Restaurant", icoon: FaUtensils },
  { naam: "Café De Klok", activiteit: "Café", icoon: FaBeer },
  { naam: "Wouters", activiteit: "Bakkerij", icoon: FaBreadSlice },
  { naam: "Van Oevelen", activiteit: "Drankenhandel", icoon: FaWineBottle },
  { naam: "Extreme Events", activiteit: "Evenementen", icoon: FaGlassCheers },
  { naam: "Klokkenhof", activiteit: "Hotel & restaurant", icoon: FaHotel },
  { naam: "Clinic Esthetic", activiteit: "Schoonheidssalon", icoon: FaSpa },
];

const gesorteerdeSponsors = [...sponsors].sort((a, b) =>
  a.naam.localeCompare(b.naam, "nl", { sensitivity: "base" })
);

export default function HomePage() {
  return (
    <>
      <style>
        {`
          @keyframes fadeInScaleUp {
            from {
              opacity: 0;
              transform: scale(0.95) translateY(10px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          .animate-card {
            opacity: 0;
            animation: fadeInScaleUp 0.5s ease-out forwards;
          }
        `}
      </style>

      <section id="home" className="relative rounded-lg overflow-hidden my-8">
        <img
          src={heroImage}
          alt="Groepsfoto Scouts Gooreind"
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-5xl font-extrabold tracking-tight">
            WELKOM BIJ SCOUTS GOOREIND
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-medium text-green-50">
            Scouts en Gidsen 71ste St.-Jozef: spel en avontuur in Gooreind
            (Wuustwezel), van het 1ste leerjaar tot het 6de middelbaar.
          </p>
        </div>
      </section>

      {/* Komende Evenementen Sectie */}
      <section
        id="evenementen"
        className="my-12 rounded-xl bg-green-50 p-8 shadow-lg"
      >
        <h2 className="mb-8 text-center text-3xl font-bold text-green-900">
          Komende Evenementen & Datums
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* Kalender / Activiteiten */}
          <div className="bg-white rounded-lg p-6 shadow-md border border-green-200 flex flex-col">
            <h3 className="text-xl font-bold text-green-800 mb-4 border-b pb-2">
              📅 Algemene Evenementen & Kampen
            </h3>
            <ul className="space-y-3 text-gray-700 flex-grow">
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Jincafé</span>
                <span className="bg-green-600 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  27 februari
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Paaseierenverkoop</span>
                <span className="bg-green-600 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  13 maart
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Tipsi</span>
                <span className="bg-green-600 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  20 maart
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Zomerbar jins</span>
                <span className="bg-green-600 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  8 mei
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-100 px-3 py-3 min-h-[52px] rounded-md sm:px-4 border border-green-300">
                <span className="min-w-0 text-sm font-bold text-green-900 sm:text-base">Klein kamp</span>
                <span className="bg-green-700 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  3 – 10 juli
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-100 px-3 py-3 min-h-[52px] rounded-md sm:px-4 border border-green-300">
                <span className="min-w-0 text-sm font-bold text-green-900 sm:text-base">Groot kamp</span>
                <span className="bg-green-700 text-white shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm">
                  16 – 26 juli
                </span>
              </li>
            </ul>
          </div>

          {/* Takkenweekenden (van jong naar oud) */}
          <div className="bg-white rounded-lg p-6 shadow-md border border-green-200 flex flex-col">
            <h3 className="text-xl font-bold text-green-800 mb-4 border-b pb-2">
              ⛺ Takkenweekenden
            </h3>
            <ul className="space-y-3 text-gray-700 flex-grow">
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Kapoenen weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  12 – 14 maart
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Welka weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  26 – 28 februari
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Wolven weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  5 - 7 maart
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Jonggiver weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  26 – 28 februari
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Giver weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  5 – 7 maart
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 bg-green-50 px-3 py-3 min-h-[52px] rounded-md sm:px-4">
                <span className="min-w-0 text-sm font-semibold text-green-900 sm:text-base">Jins weekend</span>
                <span className="bg-gray-100 text-gray-700 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-medium sm:min-w-[120px] sm:px-3 sm:text-sm border border-gray-200">
                  5 – 7 maart
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="my-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        <section
          id="social"
          className="flex flex-col rounded-xl bg-green-50 p-8 shadow-lg"
        >
          <h2 className="mb-8 text-center text-3xl font-bold text-green-900">
            Sociale media
          </h2>
          <div className="flex flex-grow items-center justify-center gap-8">
            <a
              href="https://www.facebook.com/scoutsgooreind"
              className="text-blue-700 transition hover:text-blue-600"
              aria-label="Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/scoutsgooreind/"
              className="text-pink-500 transition hover:text-pink-400"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069s-3.585-.011-4.85-.069c-3.252-.149-4.771-1.699-4.919-4.92-.058-1.265-.069-1.644-.069-4.849s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.441-.645 1.441-1.44s-.646-1.44-1.441-1.44z" />
              </svg>
            </a>
          </div>
        </section>

        <section
          id="mission"
          className="rounded-xl bg-green-50 p-8 shadow-lg md:col-span-2"
        >
          <h2 className="mb-8 text-center text-3xl font-bold text-green-900">
            Missie van Scouts en Gidsen Vlaanderen
          </h2>
          <blockquote className="border-l-4 border-green-700 pl-4 italic text-gray-700">
            Wij zijn scouts en gidsen, meisjes en jongens,<br />
            elk met een eigen verhaal. Iedereen kan erbij.<br />
            We gaan samen op verkenning en durven tuimelen in het leven.<br />
            De natuur is onze troef.<br />
            We geloven in onszelf, in elkaar en in iets meer.<br />
            We spelen een spel dat niet luchtledig is,<br />
            in vrije tijd die niet vrijblijvend is.<br />
            Met groot plezier en kleine daden<br />
            komen we op voor onze omgeving en<br />
            voor een kleurrijk Vlaanderen.<br />
            Zo dromen we luidop van gelukkige mensen<br />
            in een rechtvaardige wereld.
          </blockquote>
        </section>
      </div>

      <section id="trooper" className="my-12 rounded-xl bg-green-50 p-8 shadow-lg">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="md:col-span-2 flex flex-col items-center text-center">
            <h2 className="mb-8 text-3xl font-bold text-green-900">
              Trooper
            </h2>
            <p className="max-w-2xl text-gray-700">
              Wilt u scouts Gooreind graag financieel een duwtje in de rug geven
              en shopt u soms wel eens online? Dan is Trooper een fantastische
              manier om ons te steunen, zonder dat het u een cent extra kost!
              Klik op de volgende{" "}
              <a
                href="https://www.trooper.be/nl/trooperverenigingen/scoutsgooreind"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-green-700 underline hover:text-green-800"
              >
                link
              </a>{" "}
              en shop via onze Trooper-pagina.
            </p>
          </div>

          <img
            src={trooperImage}
            loading="lazy"
            alt="Steun Scouts Gooreind via Trooper"
            className="mx-auto rounded-lg shadow-md"
          />
        </div>
      </section>

      <section
        id="groepsadministratie"
        className="my-12 rounded-xl bg-green-50 p-8 shadow-lg"
      >
        <h2 className="mb-6 text-center text-3xl font-bold text-green-900">
          Groepsadministratie
        </h2>

        <p className="mx-auto max-w-3xl text-center text-gray-700 leading-relaxed">
          Via de Groepsadministratie kunt u zelf eenvoudig de contactgegevens en het
          adres van uw kind beheren. Ook kunt u hier terecht voor het downloaden van
          fiscale attesten.
          <br />
          <br />
          Inloggen doet u met het lidnummer van uw kind. Lukt het inloggen niet?
          Stuur dan gerust een mailtje of een berichtje, we helpen u graag verder!
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href="https://groepsadmin.scoutsengidsenvlaanderen.be/groepsadmin"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition transform hover:bg-green-700 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 transition-transform group-hover:rotate-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 3h6m0 0v6m0-6L10 14"
              />
            </svg>
            Ga naar Groepsadministratie
          </a>
        </div>
      </section>

      {/* Sponsors Sectie */}
      <section
        id="sponsors"
        className="my-12 rounded-xl bg-green-50 p-8 shadow-lg md:p-10"
      >
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-green-800">
            <FaHandshake className="h-4 w-4" aria-hidden="true" />
            Met dank aan
          </span>
          <h2 className="mt-4 text-3xl font-bold text-green-900">
            Onze Sponsors
          </h2>
          <p className="mt-3 text-gray-600">
            Hartelijk dank aan alle lokale handelaars en bedrijven die Scouts
            Gooreind steunen! Dankzij hen kunnen we elk jaar weer op kamp,
            materiaal aankopen en ons lokaal onderhouden.
          </p>
        </div>

        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3 sm:gap-4">
          {gesorteerdeSponsors.map(({ naam, activiteit, icoon }) => {
            const Icoon = icoon;
            return (
              <li
                key={naam}
                className="group flex w-[calc(50%-0.375rem)] flex-col items-center gap-2 p-3 text-center sm:w-[calc(50%-0.5rem)] sm:flex-row sm:gap-4 sm:p-4 sm:text-left lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3rem)/4)] rounded-xl border border-green-100 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700 transition-colors duration-200 group-hover:bg-green-600 group-hover:text-white">
                  <Icoon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug text-green-900 sm:text-base">
                    {naam}
                  </p>
                  <p className="mt-0.5 text-xs leading-tight text-gray-500 sm:text-sm">
                    {activiteit}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

