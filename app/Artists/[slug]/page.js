"use client";

import { useParams } from "next/navigation";
import { artistData, songs } from "@/app/assets/assets";
import { usePlayer } from "@/app/context/PlayerContext";
import { useAuth } from "@/app/context/AuthContext";
import { useEffect } from "react";

export default function ArtistPage() {
  const { slug } = useParams();
  const artist = artistData[slug];

  const { playSong, togglePlay, currentSong, isPlaying } = usePlayer();
  const { likedSongs, toggleLike, userPlaylists, addSongToPlaylist } = useAuth();

  if (!artist) {
    return <div className="text-foreground p-10">Artist not found</div>;
  }

  const getGlobalSong = (song) => songs.find((s) => s.id === song.id);

  /* 🔒 PAUSE MUSIC BY DEFAULT WHEN PAGE LOADS */
  useEffect(() => {
    if (isPlaying) {
      togglePlay();
    }
  }, []); // run once on mount

  useEffect(() => {
    const handler = (e) => {
      playSong(e.detail);
    };

    window.addEventListener("play-song", handler);
    return () => window.removeEventListener("play-song", handler);
  }, [playSong]);

  return (
    <div className="transition-all duration-300 min-h-screen text-foreground">
      {/* HEADER */}
      <div
        className="h-[250px] md:h-[350px] flex items-end px-4 md:px-8 pb-8 relative overflow-hidden rounded-3xl mx-2 md:mx-4 shadow-2xl"
      >
        <div 
          className="absolute inset-0 z-0 scale-110 blur-sm brightness-50"
          style={{
            background: `url(${artist.image}) center/cover no-repeat`,
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="relative z-20 w-full">
          <span className="flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-widest mb-2 opacity-80">
            <i className="bx bxs-badge-check text-blue-400 text-xl"></i>
            Verified Artist
          </span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight">{artist.name}</h1>
          <p className="text-sm md:text-base font-medium mt-4 opacity-70">
            {Number(artist.monthlyListeners).toLocaleString()} monthly listeners
          </p>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="px-4 md:px-8 py-8 flex items-center gap-4 md:gap-8">
        <button
          onClick={() =>
            playSong(
              getGlobalSong(artist.popular[0]),
              artist.popular.map((song) => getGlobalSong(song)),
            )
          }
          className="bg-green-500 text-black w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-3xl md:text-4xl hover:scale-105 active:scale-95 transition shadow-xl shadow-green-500/20"
        >
          <i className="bx bx-play ml-1"></i>
        </button>

        <button className="border border-foreground/10 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-foreground/5 hover:border-foreground/20 transition-all">
          <i className="bx bx-heart text-xl"></i>
          Following
        </button>

        <button className="text-3xl text-foreground/40 hover:text-foreground transition-colors">
          <i className="bx bx-dots-horizontal-rounded"></i>
        </button>
      </div>

      {/* CONTENT */}
      <div className="px-4 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 pb-32">
        {/* POPULAR SONGS */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Popular</h2>

          <div className="space-y-1">
            {artist.popular.map((song, index) => {
              const globalSong = getGlobalSong(song);
              if (!globalSong) return null;

              const isCurrent = currentSong?.id === globalSong.id;
              const playing = isCurrent && isPlaying;

              return (
                <div
                  key={song.id}
                  className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group ${
                    isCurrent ? "bg-foreground/5" : "hover:bg-foreground/5"
                  }`}
                >
                  <div className="w-8 flex items-center justify-center">
                    <span className={`text-sm font-medium ${isCurrent ? "text-green-500" : "text-foreground/40 group-hover:hidden"}`}>
                      {index + 1}
                    </span>
                    <button 
                      onClick={() => isCurrent ? togglePlay() : playSong(globalSong, artist.popular.map(s => getGlobalSong(s)))}
                      className={`text-2xl ${isCurrent ? "text-green-500 block" : "hidden group-hover:block text-foreground"}`}
                    >
                      <i className={`bx ${playing ? "bx-pause" : "bx-play"}`}></i>
                    </button>
                  </div>

                  <img src={song.image} className="w-10 h-10 md:w-12 md:h-12 rounded-lg shadow-md" alt={song.title} />

                  <div className="flex-1 min-w-0">
                    <p className={`font-bold truncate ${isCurrent ? "text-green-500" : "text-foreground"}`}>
                      {song.title}
                    </p>
                    <p className="text-xs text-foreground/50 truncate">
                      {Number(song.plays).toLocaleString()} plays
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleLike(globalSong)}
                      className={`text-xl transition-all ${likedSongs.find(s => s.id === globalSong.id) ? "text-green-500 scale-110" : "text-foreground/40 hover:text-foreground"}`}
                    >
                      <i className={`bx ${likedSongs.find(s => s.id === globalSong.id) ? "bxs-heart" : "bx-heart"}`}></i>
                    </button>

                    {userPlaylists.length > 0 && (
                      <div className="relative group/menu">
                        <button className="text-xl text-foreground/40 hover:text-foreground">
                          <i className="bx bx-plus-circle"></i>
                        </button>
                        <div className="absolute right-0 bottom-full mb-2 w-48 bg-card border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all z-50 p-2">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 px-3 py-2">Add to Playlist</p>
                          {userPlaylists.map(pl => (
                            <button
                              key={pl.id}
                              onClick={() => addSongToPlaylist(pl.id, globalSong)}
                              className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-white/5 transition-colors"
                            >
                              {pl.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <span className="text-foreground/40 text-xs md:text-sm font-medium tabular-nums w-12 text-right">
                      {song.duration}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ARTIST PICK */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Artist pick</h2>

          <div className="flex gap-4 bg-card/40 hover:bg-card/60 p-5 rounded-2xl transition-all duration-300 cursor-pointer border border-white/5 shadow-xl group">
            <img src={artist.artistPick.image} className="w-20 h-20 md:w-24 md:h-24 rounded-xl shadow-2xl group-hover:scale-105 transition-transform" alt="Artist Pick" />

            <div className="flex flex-col justify-center min-w-0">
              <p className="text-[10px] md:text-xs text-foreground/50 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                <i className="bx bx-pin text-sm"></i>
                Posted by {artist.artistPick.postedBy}
              </p>
              <p className="font-bold text-foreground truncate text-sm md:text-base mb-1">{artist.artistPick.title}</p>
              <p className="text-xs md:text-sm text-foreground/50 font-medium">{artist.artistPick.type}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
