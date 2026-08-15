import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faDollarSign,
  faBuilding,
  faGavel,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

const Reason = () => {
  const reasons = [
    {
      icon: faShieldHalved,
      title: "Asset Protection",
      description: "Strong privacy and charging order protection.",
    },
    {
      icon: faDollarSign,
      title: "$0 Sales Tax",
      description: "No sales tax on vehicle purchases or registrations.",
    },
    {
      icon: faCheckCircle,
      title: "Permanent Plates (11+ Years)",
      description: "No yearly renewals on vehicles over 11 years old.",
    },
    {
      icon: faGavel,
      title: "Court Protection",
      description: "Out-of-state LLCs protected from most lawsuits.",
    },
    {
      icon: faBuilding,
      title: "Legal in All 50 States",
      description: "Compliant when you follow the rules in the playbook.",
    },
  ];

  return (
    <section className="py-20 bg-black/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-none">
            WHY <span className="text-orange-500">MONTANA?</span>
          </h2>
          <p className="text-white/50 mt-2 text-lg">
            The most powerful LLC vehicle laws in the country.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Reasons List */}
          <div className="space-y-5">
            {reasons.map((reason, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-orange-500/60 flex items-center justify-center text-orange-500">
                  <FontAwesomeIcon icon={reason.icon} className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-lg text-white uppercase tracking-wide">
                    {reason.title}
                  </p>
                  <p className="text-white/50 text-sm mt-0.5">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Bar */}
            <div className="cta-bar px-5 py-3 mt-4 border border-orange-500/30 rounded bg-black/40 backdrop-blur-sm">
              <p className="text-orange-500 font-display font-bold uppercase tracking-wider text-sm text-center">
                More protection. More freedom. More savings.
              </p>
            </div>
          </div>

          {/* Right Column - Download Card */}
          <div id="download" className="bg-black/40 backdrop-blur-sm rounded-lg p-8 border border-orange-500/30">
            <div className="inline-flex items-center border border-orange-500 rounded-full px-4 py-1.5 mb-5">
              <span className="text-orange-500 text-xs tracking-[3px] uppercase font-bold">
                Get Your Free Playbook
              </span>
            </div>

            <h3 className="font-display text-3xl font-black uppercase text-white mb-6 leading-tight">
              DOWNLOAD THE<br />
              <span className="text-orange-500">PLAYBOOK FREE</span>
            </h3>

            <form className="space-y-0">
              {/* Step Indicators */}
              <div className="flex items-center justify-between mb-6">
                {[
                  { step: 1, label: "Your Information" },
                  { step: 2, label: "Your Vehicle" },
                  { step: 3, label: "Almost Done" },
                ].map((item, index) => (
                  <React.Fragment key={index}>
                    <div className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                            index === 0
                              ? "bg-orange-500 text-black ring-4 ring-orange-500/20"
                              : "bg-white/10 text-white/50"
                          }`}
                        >
                          {item.step}
                        </div>
                        <span className="text-xs mt-1 text-white/50 hidden sm:block">
                          {item.label}
                        </span>
                      </div>
                      {index < 2 && (
                        <div className="flex-1 h-0.5 mx-2 bg-white/10" />
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Form Fields */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white">Your Information</h3>
                <p className="text-sm text-white/50 mt-1">
                  Tell us a bit about yourself so we can send your playbook.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70">
                      First Name
                    </label>
                    <input
                      className="flex h-9 w-full rounded-md border border-white/20 bg-black/50 px-3 py-1 text-sm text-white shadow-sm transition-colors placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
                      placeholder="John"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70">
                      Last Name
                    </label>
                    <input
                      className="flex h-9 w-full rounded-md border border-white/20 bg-black/50 px-3 py-1 text-sm text-white shadow-sm transition-colors placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
                      placeholder="Doe"
                      type="text"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70">
                    Email Address
                  </label>
                  <input
                    className="flex h-9 w-full rounded-md border border-white/20 bg-black/50 px-3 py-1 text-sm text-white shadow-sm transition-colors placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
                    placeholder="john@example.com"
                    type="email"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70">
                    Phone Number
                  </label>
                  <input
                    className="flex h-9 w-full rounded-md border border-white/20 bg-black/50 px-3 py-1 text-sm text-white shadow-sm transition-colors placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
                    placeholder="(555) 123-4567"
                    type="tel"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 disabled:pointer-events-none disabled:opacity-50 bg-orange-500 text-black border border-orange-500 min-h-9 px-4 py-2 flex-1 h-12 font-semibold hover:bg-orange-400 transition-colors"
                  type="button"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reason;