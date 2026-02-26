"use client";

import { useParams } from "next/navigation";
import { playlistsData, headerSongs } from "@/app/assets/assets";
import { usePlayer } from "@/app/context/PlayerContext";
import { useAuth } from "@/app/context/AuthContext";

export default function PlaylistPage() {
  const { slug } = useParams();
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();
  const { likedSongs, toggleLike, userPlaylists, addSongToPlaylist } = useAuth();

  const playlistInfo = playlistsData[slug];

  if (!playlistInfo)
    return <div className="text-foreground p-10">Playlist Not Found</div>;

  const playlistSongs = playlistInfo.songs
    .map((id) => headerSongs.find((s) => s.id === id))
    .filter(Boolean);

  const isPlaylistPlaying = playlistSongs.some(
    (s) => s.id === currentSong?.id
  );

  return (
    <div className="transition-all duration-300 min-h-screen text-foreground">
      
      {/* HEADER */}
      <div
        className="h-[250px] md:h-[350px] flex items-end px-4 md:px-8 pb-8 relative overflow-hidden rounded-3xl mx-2 md:mx-4 shadow-2xl"
      >
        <div 
          className="absolute inset-0 z-0 scale-110 blur-sm brightness-50"
          style={{
            background: `url(${playlistInfo.image}) center/cover no-repeat`,
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="relative z-20 w-full">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest mb-2 opacity-80">
            Playlist
          </span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight">{playlistInfo.title}</h1>
          <p className="text-sm md:text-base font-medium mt-4 opacity-70 max-w-2xl">
            {playlistInfo.description}
          </p>
        </div>
      </div>

      {/* ACTION BUTTON */}
      <div className="px-4 md:px-8 py-8 flex items-center gap-4 md:gap-8">
        {playlistSongs.length > 0 && (
          <button
            onClick={() => {
              if (isPlaylistPlaying) {
                togglePlay();
              } else {
                playSong(playlistSongs[0], playlistSongs);
              }
            }}
            className="bg-green-500 text-black w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-3xl md:text-4xl hover:scale-105 active:scale-95 transition shadow-xl shadow-green-500/20"
          >
            <i
              className={`bx ${
                isPlaylistPlaying && isPlaying ? "bx-pause" : "bx-play"
              }`}
            ></i>
          </button>
        )}

        <button className="text-3xl text-foreground/40 hover:text-foreground transition-colors">
          <i className="bx bx-heart"></i>
        </button>

        <button className="text-3xl text-foreground/40 hover:text-foreground transition-colors">
          <i className="bx bx-dots-horizontal-rounded"></i>
        </button>
      </div>

      {/* CONTENT */}
      <div className="px-4 md:px-8 pb-32">
        
        {/* SONG LIST */}
        <div className="space-y-1">
          {/* List Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-bold uppercase tracking-widest text-foreground/40 border-b border-white/5 mb-4">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-7 md:col-span-6">Title</div>
            <div className="hidden md:block col-span-4">Album</div>
            <div className="col-span-4 md:col-span-1 text-right">
              <i className="bx bx-time text-lg"></i>
            </div>
          </div>

          {playlistSongs.map((song, index) => {
            const isCurrent = currentSong?.id === song.id;
            const playing = isCurrent && isPlaying;

            return (
              <div
                key={song.id}
                className={`grid grid-cols-12 gap-4 p-3 rounded-xl transition-all duration-200 group items-center ${
                  isCurrent ? "bg-foreground/5" : "hover:bg-foreground/5"
                }`}
              >
                {/* INDEX / PLAY BUTTON */}
                <div className="col-span-1 flex items-center justify-center">
                  <span className={`text-sm font-medium ${isCurrent ? "text-green-500" : "text-foreground/40 group-hover:hidden"}`}>
                    {index + 1}
                  </span>
                  <button 
                    onClick={() => isCurrent ? togglePlay() : playSong(song, playlistSongs)}
                    className={`text-2xl ${isCurrent ? "text-green-500 block" : "hidden group-hover:block text-foreground"}`}
                  >
                    <i className={`bx ${playing ? "bx-pause" : "bx-play"}`}></i>
                  </button>
                </div>

                {/* TITLE & IMAGE */}
                <div className="col-span-7 md:col-span-6 flex items-center gap-4 min-w-0">
                  <img src={song.image} className="w-10 h-10 md:w-12 md:h-12 rounded-lg shadow-md" alt={song.title} />
                  <div className="flex flex-col min-w-0">
                    <p className={`font-bold truncate text-sm md:text-base ${isCurrent ? "text-green-500" : "text-foreground"}`}>
                      {song.title}
                    </p>
                    <p className="text-xs text-foreground/50 truncate hover:underline cursor-pointer">
                      {song.artist}
                    </p>
                  </div>
                </div>

                {/* ALBUM (Hidden on small screens) */}
                <div className="hidden md:block col-span-4 flex items-center gap-4">
                  <p className="text-sm text-foreground/50 truncate hover:text-foreground cursor-pointer transition-colors">
                    {song.album || "Single"}
                  </p>
                </div>

                {/* DURATION & ACTIONS */}
                <div className="col-span-4 md:col-span-1 flex items-center justify-end gap-4">
                  <button 
                    onClick={() => toggleLike(song)}
                    className={`text-xl transition-all ${likedSongs.find(s => s.id === song.id) ? "text-green-500 scale-110" : "text-foreground/40 hover:text-foreground"}`}
                  >
                    <i className={`bx ${likedSongs.find(s => s.id === song.id) ? "bxs-heart" : "bx-heart"}`}></i>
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
                            onClick={() => addSongToPlaylist(pl.id, song)}
                            className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-white/5 transition-colors"
                          >
                            {pl.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <span className="text-foreground/40 text-xs md:text-sm font-medium tabular-nums">
                    {song.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
