// components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";

const huidigJaar = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-green-50">
      <div className="container mx-auto grid gap-8 px-4 py-10 text-sm text-gray-700 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="mb-3 text-base font-bold text-green-900">
            Scouts Gooreind
          </h2>
          <p className="flex items-start gap-2">
            <MdLocationOn
              className="mt-0.5 h-4 w-4 shrink-0 text-green-700"
              aria-hidden="true"
            />
            <span>
              Rode dreef 1
              <br />
              2990 Gooreind
            </span>
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-base font-bold text-green-900">Contact</h2>
          <ul className="space-y-2">
            <li>
              <Link
                to="/leiding#groepsleiding"
                className="text-green-700 hover:underline"
              >
                Groepsleiding en leiding per tak
              </Link>
            </li>
            <li className="flex items-start gap-2">
              <MdEmail
                className="mt-0.5 h-4 w-4 shrink-0 text-green-700"
                aria-hidden="true"
              />
              <span>
                Verhuur:{" "}
                <a
                  href="mailto:verhuurscoutsgooreind@gmail.com"
                  className="break-all text-green-700 hover:underline"
                >
                  verhuurscoutsgooreind@gmail.com
                </a>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-base font-bold text-green-900">Volg ons</h2>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/scoutsgooreind"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-blue-700 transition hover:text-blue-600"
            >
              <FaFacebook className="h-7 w-7" />
            </a>
            <a
              href="https://www.instagram.com/scoutsgooreind/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-pink-500 transition hover:text-pink-400"
            >
              <FaInstagram className="h-7 w-7" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-green-100 py-3">
        <div className="container mx-auto px-4 text-xs text-gray-500">
          © {huidigJaar} Scouts 71ste St. Jozef Gooreind
        </div>
      </div>
    </footer>
  );
}
