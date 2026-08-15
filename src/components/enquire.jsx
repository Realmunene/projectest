import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const Enquire = () => {
  const steps = [
    {
      step: "STEP 1",
      title: "Form Your Montana LLC",
      items: [
        "Submit your vehicle info to a formation service",
        "LLC is formed and takes ownership",
        "Montana plates mailed directly to you",
        "Zero DMV visits required",
      ],
      cta: {
        text: "Formation handled by Dirt Legal →",
        href: "https://www.dirtlegal.com/",
        external: true,
      },
      cardClass: "border border-orange-500/30",
    },
    {
      step: "STEP 2",
      title: "Get the Right Insurance",
      items: [
        "Policy written in the LLC's name",
        "Out-of-state garaging covered",
        "Exotics, RVs, Motorcycles — no problem",
        "Same-day quotes available",
      ],
      cta: {
        text: "Insurance via Trustway Agency →",
        href: "https://trustwayagency.com/",
        external: true,
      },
      cardClass: "border border-orange-500/30",
    },
    {
      step: "STEP 3",
      title: "Hit the Road — Tax Free",
      items: [
        "Build your compliance folder",
        "Know your 3-rule traffic stop script",
        "Operate with full legal confidence",
        "Stack more vehicles under one LLC",
      ],
      cta: {
        text: "One LLC. Unlimited Assets. →",
        href: "#download",
        external: false,
      },
      cardClass: "border border-orange-500/30",
    },
  ];

  return (
    <section className="py-20 bg-black/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-none">
            3 STEPS TO
          </h2>
          <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-none text-orange-500">
            COMPLETE VEHICLE FREEDOM.
          </h2>
          <p className="text-white/50 mt-3">
            Zero DMV visits. Zero sales tax. 100% legal.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`bg-black/40 backdrop-blur-sm rounded-lg p-6 flex flex-col gap-4 ${step.cardClass}`}
            >
              <p className="text-white/40 font-display font-bold text-xs uppercase tracking-widest">
                {step.step}
              </p>
              <h3 className="font-display text-2xl font-black uppercase text-white leading-tight">
                {step.title}
              </h3>
              <ul className="space-y-2 flex-1">
                {step.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-2 items-start text-sm text-white/60">
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="border border-orange-500/30 rounded px-3 py-2 text-center bg-black/20">
                <a
                  href={step.cta.href}
                  target={step.cta.external ? "_blank" : undefined}
                  rel={step.cta.external ? "noopener noreferrer" : undefined}
                  className="text-orange-500 font-display font-bold text-xs uppercase tracking-wide hover:text-orange-400 transition-colors"
                >
                  {step.cta.text}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-10 border border-orange-500/30 rounded px-6 py-3 text-center bg-black/40 backdrop-blur-sm">
          <p className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">
            One LLC. Every vehicle you own. $0 sales tax. Permanent Montana plates. Legal in all 50 states.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Enquire;