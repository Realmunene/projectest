import React from "react";

const Movenow = () => {
  const vehicleTypes = [
    {
      name: "Exotics & Supercars",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "JDM Imports",
      image: "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "RVs & Motorhomes",
      image: "/rv-motorhome.jpg",
    },
    {
      name: "Off-Road & Powersports",
      image: "/atv-offroad.jpg",
    },
    {
      name: "Classic Cars",
      image: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Fleet & Commercial",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="py-20 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-none mb-2">
          If It Moves —
        </h2>
        <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-none text-orange-500 mb-3">
          You Pay $0 Tax.
        </h2>
        <p className="text-white/50 mb-10">
          One LLC. Every vehicle you own. $0 sales tax.
          <br />
          Permanent plates on vehicles over 11 years old.
        </p>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {vehicleTypes.map((vehicle, index) => (
            <div
              key={index}
              className="relative rounded overflow-hidden group aspect-video border border-white/10 hover:border-orange-500/50 transition-colors"
            >
              <img
                alt={vehicle.name}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                src={vehicle.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-3">
                <span className="font-display font-bold uppercase text-white text-xs sm:text-sm tracking-wide">
                  {vehicle.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Movenow;