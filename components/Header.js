"use client";

import React, { useState } from "react";
import Link from "next/link";
import { categories, categoryCards } from "@/app/assets/assets";

const Header = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCards =
    activeCategory === "All"
      ? categoryCards
      : categoryCards.filter((card) => card.category === activeCategory);

  return (
    <section className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 w-full shadow-2xl border border-white/5">
      <div className="flex flex-wrap gap-2 md:gap-3 mb-8">
        {categories.map((cat, index) => (
          <button
            key={index}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? "bg-foreground text-background scale-105 shadow-lg shadow-black/20"
                : "bg-background/40 text-foreground/70 hover:bg-background/80 hover:text-foreground border border-white/5"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredCards.length === 0 ? (
        <div className="text-foreground/40 text-sm py-12 text-center border border-dashed border-white/10 rounded-xl">
          No items available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredCards.map((card, index) => (
            <Link
              key={index}
              href={`/playlists/${card.title
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
              className="relative group flex items-center gap-4 bg-background/30 hover:bg-background/60 transition-all duration-300 rounded-xl p-3 border border-transparent hover:border-white/10 overflow-hidden"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg shadow-md group-hover:scale-105 transition-transform duration-300"
              />

              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-sm sm:text-base font-bold text-foreground truncate">
                  {card.title}
                </span>
                <span className="text-xs text-foreground/50">
                  {card.category}
                </span>
              </div>

              <div className="absolute right-4 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <button className="bg-green-500 text-black w-10 h-10 flex items-center justify-center rounded-full shadow-xl hover:scale-110 transition-transform">
                  <i className="bx bx-play text-2xl"></i>
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Header;
