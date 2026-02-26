"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "@/app/context/ThemeContext";
import { usePlayer } from "@/app/context/PlayerContext";
import { useAuth } from "@/app/context/AuthContext";
import { songs, playlists } from "@/app/assets/assets";

const leftItems = [
  { icon: "bx-chevron-left" },
  { icon: "bx-chevron-right" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { playSong } = usePlayer();
  const { addKnownArtist, user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = songs.filter(song => 
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Remove duplicates based on song title (case-insensitive)
    const uniqueResults = Array.from(
      new Map(filtered.map(item => [item.title.toLowerCase(), item])).values()
    );
    
    setSearchResults(uniqueResults.slice(0, 5));

    // AI/ML Simulation: If user searches for an artist, add them to known artists after a delay
    const matchingArtist = playlists.find(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matchingArtist) {
      const timer = setTimeout(() => {
        addKnownArtist(matchingArtist);
      }, 2000); // 2 second "learning" delay
      return () => clearTimeout(timer);
    }
  }, [searchQuery, addKnownArtist]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSongClick = (song) => {
    playSong(song, songs);
    setShowResults(false);
    setSearchQuery("");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-navbar backdrop-blur-md flex items-center px-4 md:px-6 border-b border-white/5">
      
      <label
        htmlFor="sidebar-toggle"
        className="bg-card hover:bg-white/10 p-2 rounded-full transition cursor-pointer"
      >
        <i className="bx bx-menu text-xl"></i>
      </label>

      <div className="hidden md:flex items-center gap-4 ml-4">
        {leftItems.map((item, index) => (
          <button
            key={index}
            className="bg-card hover:bg-white/10 p-2 rounded-full transition"
          >
            <i className={`bx ${item.icon} text-xl`}></i>
          </button>
        ))}
      </div>

      <div className="flex-1 flex justify-center px-2 md:px-6 relative" ref={searchRef}>
        <div className="bg-card rounded-full px-4 md:px-5 py-2 w-full max-w-md flex items-center gap-3 border border-white/5 focus-within:border-white/20 transition-all">
          <button className="bg-background p-2 rounded-full hover:bg-white/10 transition hidden sm:block">
            <i className="bx bx-home-alt-2 text-xl"></i>
          </button>

          <div className="flex items-center gap-3 flex-1 sm:border-l border-white/10 sm:pl-4">
            <i className="bx bx-search text-foreground/50 text-lg"></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              placeholder="What do you want to play?"
              className="bg-transparent outline-none text-sm w-full placeholder-foreground/40"
            />
          </div>
        </div>

        {showResults && searchResults.length > 0 && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-full max-w-md bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[60] backdrop-blur-xl">
            {searchResults.map((song) => (
              <div 
                key={song.id}
                onClick={() => handleSongClick(song)}
                className="flex items-center gap-3 p-3 hover:bg-white/5 cursor-pointer transition-colors"
              >
                <img src={song.image} className="w-10 h-10 rounded-md object-cover" alt="" />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-foreground truncate">{song.title}</span>
                  <span className="text-xs text-foreground/50 truncate">{song.artist}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={toggleTheme}
          className="bg-card hover:bg-white/10 p-2 rounded-full transition"
          title="Toggle Theme"
        >
          <i className={`bx ${theme === "dark" ? "bx-sun" : "bx-moon"} text-xl`}></i>
        </button>

        {user ? (
          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="bg-green-500 text-black w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold hover:scale-105 transition-all shadow-lg shadow-green-500/20"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-[60]">
                <div className="p-4 border-b border-white/5">
                  <p className="text-sm font-bold text-foreground truncate">{user.name}</p>
                  <p className="text-[10px] font-bold text-foreground/40 truncate uppercase tracking-widest">{user.email}</p>
                </div>
                <div className="p-2">
                  <Link 
                    href="/profile"
                    className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <i className="bx bx-user text-lg"></i>
                    Profile
                  </Link>
                  <button 
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                    }}
                    className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors mt-1"
                  >
                    <i className="bx bx-log-out text-lg"></i>
                    Log Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <button className="text-foreground/80 hover:text-foreground text-sm font-medium transition hidden sm:block">
              Log in
            </button>

            <button className="bg-foreground text-background text-sm font-semibold px-4 md:px-6 py-2 rounded-full hover:scale-105 active:scale-95 transition">
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
