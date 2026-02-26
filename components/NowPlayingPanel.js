"use client";

import React from "react";

const NowPlayingPanel = ({ song, show, setShow }) => {
  if (!song) return null;

  return (
    <div
      className={`fixed right-6 bottom-[105px] h-[450px] w-[350px] bg-card backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col transition-all duration-500 ease-in-out z-50 shadow-2xl
      ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"}`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between p-5 border-b border-white/5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/50">Now Playing</h3>
        <button 
          onClick={() => setShow(false)}
          className="bg-background/40 hover:bg-white/10 p-2 rounded-full transition-colors"
        >
          <i className="bx bx-x text-xl text-foreground"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide">
        {/* ARTWORK */}
        <div className="relative group">
          <img
            src={song.image}
            alt={song.title}
            className="w-full aspect-square rounded-2xl object-cover shadow-2xl"
          />
        </div>

        {/* INFO */}
        <div className="space-y-1">
          <h2 className="text-xl font-black tracking-tight text-foreground truncate">{song.title}</h2>
          <p className="text-sm font-medium text-foreground/60 hover:text-foreground hover:underline cursor-pointer transition-all">{song.artist}</p>
        </div>

        {/* ABOUT / CREDITS */}
        <div className="bg-background/40 p-4 rounded-2xl border border-white/5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/40">About the artist</h3>
          <p className="text-xs font-medium leading-relaxed text-foreground/70 line-clamp-2">
            Celebrating and sharing love for music with all of you.
          </p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] font-bold text-foreground/40">56.2M Monthly Listeners</span>
            <button className="text-[10px] font-bold text-green-500 hover:underline uppercase tracking-widest">Follow</button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="p-4 bg-background/20 border-t border-white/5">
        <button
          onClick={() => setShow(false)}
          className="w-full bg-background/40 hover:bg-white/10 text-foreground text-xs font-bold py-3 rounded-xl transition-all border border-white/5"
        >
          Close Panel
        </button>
      </div>
    </div>
  );
};

export default NowPlayingPanel;
