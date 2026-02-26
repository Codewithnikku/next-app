"use client";

import React from "react";
import Link from "next/link";
import { topItems, playlists } from "@/app/assets/assets";
import { useAuth } from "@/app/context/AuthContext";

const Sidebar = () => {
  const { user, userPlaylists, createPlaylist, likedSongs, knownArtists } = useAuth();

  const handleCreatePlaylist = () => {
    const name = prompt("Enter playlist name:");
    if (name) createPlaylist(name);
  };

  const isAdmin = user?.email === "admin12@gmail.com";
  const displayArtists = isAdmin ? playlists : knownArtists;

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] md:w-[80px] md:group-has-[:checked]:w-[260px] bg-sidebar pt-[72px] transition-all duration-300 z-40 -translate-x-full md:translate-x-0 group-has-[:checked]:translate-x-0 border-r border-white/5">
      <div className="flex flex-col h-full">
        {/* Top Menu */}
        <div className="px-6 space-y-6 pt-6">
          {topItems.map((item, index) => (
            <Link
              key={index}
              href={item.label === "Home" ? "/" : "#"}
              className="flex items-center gap-4 text-foreground/70 hover:text-foreground transition cursor-pointer group/item"
            >
              <i className={`bx ${item.icon} text-2xl group-hover/item:scale-110 transition-transform`}></i>
              <span className="text-sm font-medium block md:hidden md:group-has-[:checked]:block whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          ))}
          
          {/* Create Playlist Button */}
          <Link
            href="/create-playlist"
            className="flex items-center gap-4 text-foreground/70 hover:text-foreground transition cursor-pointer group/item"
          >
            <i className="bx bx-plus-circle text-2xl group-hover/item:scale-110 transition-transform text-green-500"></i>
            <span className="text-sm font-medium block md:hidden md:group-has-[:checked]:block whitespace-nowrap">
              Create Playlist
            </span>
          </Link>

          {/* Liked Songs Shortcut */}
          <div className="flex items-center gap-4 text-foreground/70 hover:text-foreground transition cursor-pointer group/item">
            <i className="bx bxs-heart text-2xl group-hover/item:scale-110 transition-transform text-purple-500"></i>
            <span className="text-sm font-medium block md:hidden md:group-has-[:checked]:block whitespace-nowrap">
              Liked Songs ({likedSongs.length})
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-white/5"></div>
        
        {/* Playlists Section */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
          {/* User Playlists */}
          {userPlaylists.map((pl) => (
            <Link
              key={pl.id}
              href={`/user-playlist/${pl.id}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors group/link cursor-pointer"
            >
              <div className="w-12 h-12 rounded-md bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg">
                <i className="bx bx-music text-xl text-white"></i>
              </div>
              <div className="flex flex-col block md:hidden md:group-has-[:checked]:block overflow-hidden">
                <span className="text-sm font-medium text-foreground truncate">
                  {pl.title}
                </span>
                <span className="text-xs text-foreground/50 truncate">
                  Playlist • {pl.songs.length} songs
                </span>
              </div>
            </Link>
          ))}

          {/* Artists from assets.js */}
          {displayArtists.map((item, index) => (
            <Link
              key={index}
              href={`/Artists/${item.slug}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors group/link"
            >
              <img src={item.image} className="w-12 h-12 rounded-md object-cover shadow-lg" alt={item.name} />
              <div className="flex flex-col block md:hidden md:group-has-[:checked]:block overflow-hidden">
                <span className="text-sm font-medium text-foreground truncate">
                  {item.name}
                </span>
                <span className="text-xs text-foreground/50 truncate">
                  Artist
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
