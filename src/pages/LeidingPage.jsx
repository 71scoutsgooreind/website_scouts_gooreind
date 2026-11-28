import React from "react";
import { leidingData } from "../assets/leiding";
import jefkeLogo from "../assets/images/algemeen/JEFKELOGO.svg";

// Korte namen voor de knoppen bovenaan de pagina
const knopLabels = {
  "Kapoenen leiding": "Kapoenen",
  "Welka leiding": "Welka's",
  Wolvenleiding: "Wolven",
  Jonggiverleiding: "Jonggivers",
  Giverleiding: "Givers",
  "Jin leiding": "Jins",
};

const sectieId = (title) => title.toLowerCase().replace(/\s/g, "-");

// A helper to render contact info as clickable links
const ContactInfo = ({ detail }) => {
  if (detail.includes("@")) {
    return (
      <a
        href={`mailto:${detail}`}
        className="text-green-700 hover:underline"
      >
        {detail}
      </a>
    );
  }

  // Regex to match phone numbers
  if (detail.match(/^0[0-9\s/]{8,}/)) {
    return (
      <a
        href={`tel:${detail.replace(/\s/g, "")}`}
        className="text-green-700 hover:underline"
      >
        {detail}
      </a>
    );
  }

  return <span>{detail}</span>;
};

export default function LeidingPage() {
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
      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-green-50 tracking-tight sm:text-5xl md:text-6xl">
            Leiding
          </h1>
        </div>

        <nav
          aria-label="Spring naar tak"
          className="mx-auto mb-4 flex max-w-4xl flex-wrap justify-center gap-2"
        >
          {leidingData.map((group) => (
            <a
              key={group.title}
              href={`#${sectieId(group.title)}`}
              onClick={(e) => {
                e.preventDefault();
                const id = sectieId(group.title);
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: "smooth" });
                window.history.replaceState(null, "", `#${id}`);
              }}
              className="rounded-full border border-green-600 bg-green-800 px-4 py-2 text-sm font-semibold text-green-50 transition hover:bg-green-50 hover:text-green-900"
            >
              {knopLabels[group.title] ?? group.title}
            </a>
          ))}
        </nav>

        {leidingData.map((group) => (
          <section
            key={group.title}
            id={sectieId(group.title)}
            className="my-16 scroll-mt-32"
          >
            <h2 className="text-3xl font-bold text-green-50 text-center mb-10 border-b-2 border-green-700 pb-2">
              {group.title}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {group.members.map((member, index) => (
                <div
                  key={member.name}
                  className="bg-green-50 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col animate-card"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Afbeelding met vaste verhouding */}
                  <div className="w-full aspect-square bg-green-200 flex items-center justify-center overflow-hidden">
                    {member.image ? (
                      <img
                        loading="lazy"
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-contain object-center"
                      />
                    ) : (
                      <img
                        loading="lazy"
                        src={jefkeLogo}
                        alt=""
                        aria-hidden="true"
                        className="h-2/3 w-2/3 object-contain opacity-80"
                      />
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-grow flex flex-col">
                    <h3 className="text-xl font-semibold text-green-900">
                      {member.name}
                    </h3>
                    <p className="text-md text-green-700 italic mb-4">
                      {member.scoutsName}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 mt-4">
                      {member.details.map((detail, index) => (
                        <li key={index}>
                          <ContactInfo detail={detail} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
