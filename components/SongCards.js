"use client";

import React, { useRef, useState, useEffect } from "react";
import { songsCard } from "@/app/assets/assets";

const SongCards = () => {
  const scrollRef = useRef(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
    }
  };

  useEffect(() => {
    updateScroll();
    const refCurrent = scrollRef.current;
    refCurrent.addEventListener("scroll", updateScroll);
    window.addEventListener("resize", updateScroll);

    return () => {
      refCurrent.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].offsetWidth + 16; // card width + gap
      scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  return (
    <section className="px-2">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Your Playlists</h2>
        <button className="text-sm font-bold text-foreground/50 hover:text-foreground transition">Show all</button>
      </div>

      <div className="relative group/container">
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {songsCard.map((song, index) => (
            <div
              key={index}
              className="group flex-shrink-0 w-[160px] sm:w-[180px] md:w-[200px] bg-card/40 hover:bg-card/80 transition-all duration-300 rounded-xl p-4 border border-transparent hover:border-white/5 shadow-lg"
            >
              <div className="relative mb-4">
                <img
                  src={song.image}
                  alt={song.title}
                  className="w-full aspect-square object-cover rounded-lg shadow-xl group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute bottom-3 right-3 w-12 h-12 flex items-center justify-center rounded-full bg-green-500 text-black shadow-2xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 active:scale-95">
                  <i className="bx bx-play text-3xl"></i>
                </button>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base font-bold text-foreground truncate">{song.title}</span>
                <span className="text-sm text-foreground/50 truncate mt-1">{song.singer}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Buttons */}
        {canScrollRight && (
          <button
            onClick={scrollRight}
            className="absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 w-12 h-12 bg-card border border-white/10 rounded-full flex items-center justify-center text-foreground shadow-2xl opacity-0 group-hover/container:opacity-100 transition-opacity hover:scale-110 active:scale-95"
          >
            <i className="bx bx-chevron-right text-3xl"></i>
          </button>
        )}
      </div>
    </section>
  );
};

export default SongCards;
