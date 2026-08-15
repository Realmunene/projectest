import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faShieldHalved,
  faDollarSign,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";

import heroImage from "../assets/hero.webp";

const Home = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          
          {/* Badge */}
          <div className="inline-flex items-center border border-orange-500 rounded-full px-5 py-2 mb-8">
            <span className="text-orange-500 text-xs tracking-[3px] uppercase font-bold">
              Montana LLC Playbook
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase leading-none tracking-tight mb-6">
            <span className="text-white block">100% LEGAL.</span>
            <span className="text-orange-500 block">0% SALES TAX.</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white/70 max-w-xl mb-10 leading-relaxed">
            The smarter way to own what moves you. One LLC. Every vehicle you own. Zero sales tax. Permanent Montana plates.
          </p>

          {/* CTA */}
          <a 
            href="#download" 
            className="
              inline-block 
              bg-orange-500 
              text-black 
              font-display 
              font-black 
              uppercase 
              tracking-wider 
              text-lg 
              px-10 
              py-4 
              rounded 
              hover:bg-orange-400 
              transition-colors
            "
          >
            Get the FREE Playbook →
          </a>

          {/* Feature Cards */}
          <div className="
            mt-16 
            grid 
            grid-cols-3 
            gap-px 
            max-w-lg 
            border 
            border-orange-500/30 
            rounded 
            overflow-hidden
          ">
            {/* Card 1 */}
            <div className="bg-black/70 backdrop-blur-sm p-4 flex flex-col items-center text-center gap-2 border-r border-orange-500/20 last:border-r-0">
              <FontAwesomeIcon 
                icon={faShieldHalved} 
                className="text-orange-500 w-6 h-6" 
              />
              <span className="font-display font-bold text-sm text-orange-500 uppercase tracking-wide leading-tight">
                100% LEGAL
              </span>
              <span className="text-white/50 text-xs leading-tight">
                All 50 states
              </span>
            </div>

            {/* Card 2 */}
            <div className="bg-black/70 backdrop-blur-sm p-4 flex flex-col items-center text-center gap-2 border-r border-orange-500/20 last:border-r-0">
              <FontAwesomeIcon 
                icon={faDollarSign} 
                className="text-orange-500 w-6 h-6" 
              />
              <span className="font-display font-bold text-sm text-orange-500 uppercase tracking-wide leading-tight">
                $0 SALES TAX
              </span>
              <span className="text-white/50 text-xs leading-tight">
                Keep your money
              </span>
            </div>

            {/* Card 3 */}
            <div className="bg-black/70 backdrop-blur-sm p-4 flex flex-col items-center text-center gap-2 border-r border-orange-500/20 last:border-r-0">
              <FontAwesomeIcon 
                icon={faBuilding} 
                className="text-orange-500 w-6 h-6" 
              />
              <span className="font-display font-bold text-sm text-orange-500 uppercase tracking-wide leading-tight">
                MONTANA LLC
              </span>
              <span className="text-white/50 text-xs leading-tight">
                One LLC. Unlimited assets.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;