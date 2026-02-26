"use client";

import React from "react";
import { useAuth } from "@/app/context/AuthContext";
import { usePlayer } from "@/app/context/PlayerContext";
import Link from "next/link";

const ProfilePage = () => {
  const { user, playHistory, likedSongs, userPlaylists, logout } = useAuth();
  const { playSong } = usePlayer();

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 space-y-16 pb-32 animate-in fade-in duration-700">
      
      {/* USER HEADER */}
      <div className="flex flex-col md:flex-row items-center md:items-end gap-8 bg-gradient-to-b from-green-500/20 to-transparent -mx-8 -mt-8 p-8 pt-12 rounded-b-[3rem]">
        <div className="w-48 h-48 rounded-full bg-green-500 flex items-center justify-center text-black text-7xl font-black shadow-2xl border-8 border-background relative group">
          {user.name.charAt(0).toUpperCase()}
          <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
            <i className="bx bx-pencil text-3xl text-white"></i>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-foreground/60">Profile</span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-foreground">
            {user.name}
          </h1>
          <div className="flex items-center justify-center md:justify-start gap-4 text-sm font-medium">
            <span className="bg-white/5 px-4 py-1.5 rounded-full border border-white/5">{user.email}</span>
            <span className="text-foreground/40">•</span>
            <span className="font-bold text-green-500">{userPlaylists.length} Playlists</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT COLUMN - STATS & ACTIONS */}
        <div className="space-y-8">
          <section className="bg-card/40 rounded-3xl p-8 border border-white/5 space-y-6 shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40">Account Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-sm font-medium text-foreground/60">Subscription</span>
                <span className="text-sm font-bold text-green-500">Spotify Free</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-sm font-medium text-foreground/60">Liked Songs</span>
                <span className="text-sm font-bold">{likedSongs.length}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-foreground/60">Recent Activity</span>
                <span className="text-sm font-bold">{playHistory.length} Tracks</span>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full bg-white/5 hover:bg-red-500/10 text-red-400 font-bold py-4 rounded-2xl transition-all border border-white/5 flex items-center justify-center gap-3"
            >
              <i className="bx bx-log-out text-xl"></i>
              Log Out of Account
            </button>
          </section>

          <section className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 text-white space-y-4 shadow-2xl relative overflow-hidden group">
            <i className="bx bxs-zap absolute -right-4 -bottom-4 text-9xl opacity-10 group-hover:scale-110 transition-transform duration-700"></i>
            <h3 className="text-xl font-black">Upgrade to Premium</h3>
            <p className="text-white/70 text-sm font-medium">Get ad-free music, offline playback, and high-quality audio.</p>
            <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:scale-105 transition-all relative z-10">
              Learn More
            </button>
          </section>
        </div>

        {/* RIGHT COLUMN - CONTENT */}
        <div className="lg:col-span-2 space-y-12">
          {/* RECENTLY PLAYED */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black tracking-tight">Recently Played</h2>
              <Link href="/" className="text-xs font-bold uppercase tracking-widest text-foreground/40 hover:text-foreground transition">Home</Link>
            </div>
            {playHistory.length > 0 ? (
              <div className="grid grid-cols-1 gap-3">
                {playHistory.slice(0, 5).map((song, index) => (
                  <div 
                    key={`${song.id}-${index}`}
                    onClick={() => playSong(song)}
                    className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden shadow-lg relative">
                      <img src={song.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <i className="bx bx-play text-2xl text-white"></i>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate text-sm">{song.title}</p>
                      <p className="text-xs text-foreground/50 truncate">{song.artist}</p>
                    </div>
                    <i className="bx bx-time-five text-foreground/20 text-sm"></i>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-card/20 rounded-3xl border border-dashed border-white/10">
                <p className="text-foreground/40 font-medium">No recent history yet.</p>
              </div>
            )}
          </section>

          {/* TOP PLAYLISTS */}
          <section className="space-y-6">
            <h2 className="text-2xl font-black tracking-tight">Your Top Playlists</h2>
            {userPlaylists.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {userPlaylists.slice(0, 3).map((pl) => (
                  <Link 
                    key={pl.id}
                    href={`/user-playlist/${pl.id}`}
                    className="group bg-card/40 hover:bg-card/80 p-4 rounded-3xl transition-all border border-white/5 shadow-xl"
                  >
                    <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center mb-4 shadow-inner">
                      <i className="bx bx-music text-5xl text-white/20 group-hover:scale-110 transition-transform"></i>
                    </div>
                    <p className="font-bold truncate text-sm">{pl.title}</p>
                    <p className="text-xs text-foreground/50 truncate mt-1">{pl.songs.length} songs</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-card/20 rounded-3xl border border-dashed border-white/10">
                <p className="text-foreground/40 font-medium text-sm mb-4">You haven't created any playlists yet.</p>
                <Link href="/create-playlist" className="text-green-500 text-xs font-bold uppercase tracking-widest hover:underline">Create One Now</Link>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
