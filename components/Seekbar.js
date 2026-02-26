"use client";

import React, { useEffect } from "react";
import { usePlayer } from "@/app/context/PlayerContext";
import NowPlayingPanel from "./NowPlayingPanel";

const Seekbar = () => {
  const {
    audioRef,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    setVolume,
    setCurrentTime,
    togglePlay,
    nextSong,
    prevSong,
    toggleShuffle,
    toggleRepeat,
    shuffle,
    repeatMode,
    showRightPanel,
    setShowRightPanel,
  } = usePlayer();

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume, audioRef]);

  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setCurrentTime(e.target.value);
  };

  const handleVolume = (e) => {
    audioRef.current.volume = e.target.value;
    setVolume(e.target.value);
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 h-[90px] md:h-[105px] bg-navbar backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-4 md:px-6 z-50">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-3 md:gap-4 w-auto md:w-1/4 min-w-0">
          {currentSong ? (
            <>
              <img
                src={currentSong.image}
                alt={currentSong.title}
                className="w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover shadow-2xl"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-foreground truncate">{currentSong.title}</p>
                <p className="text-xs text-foreground/50 truncate">{currentSong.artist}</p>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-card flex items-center justify-center border border-white/5">
                <i className="bx bx-music text-2xl text-foreground/10"></i>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-foreground/20">No song playing</p>
              </div>
            </div>
          )}
        </div>

        {/* CENTER SECTION */}
        <div className="flex flex-col items-center gap-1 flex-1 md:w-2/4 px-4 max-w-2xl">

          {/* Controls */}
          <div className="flex items-center gap-4 md:gap-8 text-foreground/60">
            <button 
              onClick={toggleShuffle}
              className={`hover:scale-110 transition hidden sm:block ${shuffle ? "text-green-500" : "hover:text-foreground"}`}
            >
              <i className="bx bx-shuffle text-xl md:text-2xl"></i>
            </button>

            <button onClick={prevSong} className="hover:scale-110 transition hover:text-foreground">
              <i className="bx bx-skip-previous text-2xl md:text-3xl"></i>
            </button>

            <button 
              onClick={togglePlay}
              className="bg-foreground text-background w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-lg"
            >
              <i className={`bx ${isPlaying ? "bx-pause" : "bx-play"} text-2xl md:text-3xl`}></i>
            </button>

            <button onClick={nextSong} className="hover:scale-110 transition hover:text-foreground">
              <i className="bx bx-skip-next text-2xl md:text-3xl"></i>
            </button>

            <button 
              onClick={toggleRepeat}
              className={`hover:scale-110 transition hidden sm:block ${repeatMode !== "off" ? "text-green-500" : "hover:text-foreground"}`}
            >
              <i className={`bx ${repeatMode === "one" ? "bx-repeat-one" : "bx-repeat"} text-xl md:text-2xl`}></i>
            </button>
          </div>

          {/* Timeline */}
          <div className="flex items-center gap-3 w-full">
            <span className="text-[10px] md:text-xs text-foreground/40 font-medium tabular-nums w-8 text-right">
              {formatTime(currentTime)}
            </span>
            <div className="relative flex-1 group h-1 bg-foreground/10 rounded-full overflow-hidden">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime || 0}
                onChange={handleSeek}
                className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="h-full bg-foreground/80 group-hover:bg-green-500 transition-colors rounded-full"
                style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
              ></div>
            </div>
            <span className="text-[10px] md:text-xs text-foreground/40 font-medium tabular-nums w-8">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="hidden lg:flex items-center justify-end gap-3 w-1/4">
          <button className="text-foreground/60 hover:text-foreground transition-colors p-1.5" title="Lyrics">
            <i className="bx bx-microphone text-xl"></i>
          </button>

          <button 
            onClick={() => setShowRightPanel(!showRightPanel)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${
              showRightPanel 
                ? "bg-green-500 text-black shadow-lg shadow-green-500/20" 
                : "bg-card hover:bg-white/10 text-foreground/60 hover:text-foreground"
            }`}
            title="Now Playing View"
          >
            <i className={`bx ${showRightPanel ? "bxs-playlist" : "bx-list-ul"} text-xl`}></i>
            <span className="text-xs font-bold uppercase tracking-wider hidden xl:block">Now Playing</span>
          </button>

          <button className="text-foreground/60 hover:text-foreground transition-colors p-1.5" title="Connect to a device">
            <i className="bx bx-devices text-xl"></i>
          </button>
          
          <div className="flex items-center gap-2 group w-24 xl:w-32 ml-1">
            <i className="bx bx-volume-full text-foreground/60 group-hover:text-foreground transition text-xl"></i>
            <div className="relative flex-1 h-1 bg-foreground/10 rounded-full overflow-hidden">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolume}
                className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="h-full bg-foreground/60 group-hover:bg-green-500 transition-colors rounded-full"
                style={{ width: `${volume * 100}%` }}
              ></div>
            </div>
          </div>

          <button className="text-foreground/60 hover:text-foreground transition-colors p-1.5" title="Full screen">
            <i className="bx bx-fullscreen text-xl"></i>
          </button>
        </div>

        {showRightPanel && (
          <div className="fixed bottom-[105px] right-6 z-50">
            <NowPlayingPanel
              song={currentSong}
              show={showRightPanel}
              setShow={setShowRightPanel}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Seekbar;
