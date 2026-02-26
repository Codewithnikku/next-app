"use client";

import Header from '@/components/Header';
import SongCards from '@/components/SongCards';
import { useAuth } from '@/app/context/AuthContext';
import { usePlayer } from '@/app/context/PlayerContext';
import Link from 'next/link';

export default function Home() {
  const { user, playHistory, likedSongs } = useAuth();
  const { playSong } = usePlayer();

  if (!user) return null;

  const isAdmin = user?.email === "admin12@gmail.com";
  // Simple recommendation: songs played more than once, or just recent history
  const recommendations = playHistory.slice(0, 6);

  return (
    <div className="flex flex-col gap-12 pb-32">
      {/* WELCOME SECTION */}
      <section className="animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
          {isAdmin ? "Admin Dashboard" : `Good day, ${user.name}`}
        </h1>
        <p className="text-foreground/50 font-medium">
          {isAdmin ? "Manage and explore the full music library." : "What's on your mind today?"}
        </p>
      </section>

      {/* RECENTLY PLAYED / RECOMMENDATIONS (Show if history exists) */}
      {recommendations.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Jump back in</h2>
            <button className="text-sm font-bold text-foreground/50 hover:text-foreground transition">See all</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recommendations.map((song, index) => (
              <div 
                key={`${song.id}-${index}`}
                onClick={() => playSong(song)}
                className="group bg-card/40 hover:bg-card/80 p-4 rounded-2xl transition-all duration-300 cursor-pointer border border-white/5"
              >
                <div className="relative mb-4">
                  <img src={song.image} className="w-full aspect-square object-cover rounded-xl shadow-2xl group-hover:scale-105 transition-transform duration-500" alt="" />
                  <button className="absolute bottom-2 right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-black opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-xl">
                    <i className="bx bx-play text-2xl"></i>
                  </button>
                </div>
                <p className="font-bold truncate text-sm">{song.title}</p>
                <p className="text-xs text-foreground/50 truncate mt-1">{song.artist}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EMPTY STATE (Only for standard users with no history) */}
      {!isAdmin && recommendations.length === 0 && (
        <section className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-1000">
          <div className="w-24 h-24 bg-card/50 rounded-full flex items-center justify-center shadow-inner">
            <i className="bx bx-plus text-5xl text-foreground/10"></i>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight">Your music world is empty</h2>
            <p className="text-foreground/40 max-w-sm mx-auto font-medium">Use the search bar above to find your first artist and start building your library.</p>
          </div>
        </section>
      )}

      {/* DISCOVER SECTION (ONLY FOR ADMIN) */}
      {isAdmin && (
        <section className="space-y-8">
          <Header />
          <SongCards />
        </section>
      )}

      {/* USER DISCOVER SECTION (Show only after they have some activity) */}
      {!isAdmin && recommendations.length > 0 && (
        <section className="space-y-8">
          <Header />
          <SongCards />
        </section>
      )}

      {/* LIKED SONGS SHORTCUT */}
      {likedSongs.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Your favorites</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {likedSongs.slice(0, 4).map((song) => (
              <div 
                key={song.id}
                onClick={() => playSong(song)}
                className="flex items-center gap-4 bg-card/40 hover:bg-card/80 p-3 rounded-2xl cursor-pointer border border-white/5 transition-all group"
              >
                <img src={song.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold truncate">{song.title}</p>
                  <p className="text-xs text-foreground/50">{song.artist}</p>
                </div>
                <i className="bx bxs-heart text-green-500 text-xl mr-2"></i>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
