"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { songs } from "@/app/assets/assets";
import { usePlayer } from "@/app/context/PlayerContext";
import toast from "react-hot-toast";

const UserPlaylistPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { userPlaylists, addSongToPlaylist, user } = useAuth();
  const { playSong } = usePlayer();
  const [searchTerm, setSearchTerm] = useState("");

  const playlist = userPlaylists.find((pl) => pl.id === id);

  if (!user) return null;
  if (!playlist) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <i className="bx bx-error-circle text-6xl text-foreground/20"></i>
        <h2 className="text-2xl font-bold">Playlist not found</h2>
        <button 
          onClick={() => router.push("/")}
          className="text-green-500 font-bold hover:underline"
        >
          Go back home
        </button>
      </div>
    );
  }

  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-32 animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row items-end gap-8 bg-gradient-to-b from-purple-500/20 to-transparent -mx-8 -mt-8 p-8 pt-12">
        <div className="w-48 h-48 md:w-60 md:h-60 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-2xl flex-shrink-0">
          <i className="bx bx-music text-8xl text-white/20"></i>
        </div>
        <div className="flex-1 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-foreground/60">Public Playlist</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-foreground">
            {playlist.title}
          </h1>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="font-bold">{user.name}</span>
            <span className="text-foreground/40">•</span>
            <span className="text-foreground/60">{playlist.songs.length} songs</span>
          </div>
        </div>
      </div>

      {/* PLAYLIST SONGS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Songs in this playlist</h2>
        {playlist.songs.length > 0 ? (
          <div className="grid grid-cols-1 gap-2">
            {playlist.songs.map((song, index) => (
              <div 
                key={`${song.id}-${index}`}
                className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5"
              >
                <div className="w-8 text-center text-sm font-medium text-foreground/40 group-hover:text-transparent relative">
                  {index + 1}
                  <button 
                    onClick={() => playSong(song, playlist.songs)}
                    className="absolute inset-0 flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100"
                  >
                    <i className="bx bx-play text-xl"></i>
                  </button>
                </div>
                <img src={song.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold truncate text-sm">{song.title}</p>
                  <p className="text-xs text-foreground/50 truncate">{song.artist}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-card/20 rounded-3xl border border-dashed border-white/10">
            <p className="text-foreground/40 font-medium">This playlist is currently empty.</p>
          </div>
        )}
      </section>

      {/* SEARCH & ADD SECTION */}
      <section className="space-y-8 pt-12 border-t border-white/5">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Let's find something for your playlist</h2>
          <div className="relative max-w-md">
            <i className="bx bx-search absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 text-xl"></i>
            <input
              type="text"
              placeholder="Search for songs or artists"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-card border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-foreground text-sm font-medium focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {filteredSongs.slice(0, 8).map((song) => (
            <div 
              key={song.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group"
            >
              <img src={song.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate text-sm">{song.title}</p>
                <p className="text-xs text-foreground/50 truncate">{song.artist}</p>
              </div>
              <button
                onClick={() => addSongToPlaylist(id, song)}
                className="px-6 py-2 rounded-full border border-white/10 text-xs font-bold hover:border-white hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default UserPlaylistPage;
