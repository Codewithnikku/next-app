"use client";

import { createContext, useContext, useRef, useState, useEffect } from "react";
import { songs } from "@/app/assets/assets";
import { useAuth } from "./AuthContext";

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const { recordPlay } = useAuth();
  const audioRef = useRef(null);

  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off");
  const [showRightPanel, setShowRightPanel] = useState(false);

  const currentSong = queue[currentIndex] || null;

  useEffect(() => {
    if (!audioRef.current) return;
    if (!currentSong?.src) return;

    audioRef.current.src = currentSong.src;
    audioRef.current.load();
    audioRef.current.play();
    setIsPlaying(true);
  }, [currentIndex, queue]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  const playSong = (song, newQueue = songs) => {
    const index = newQueue.findIndex((s) => s.id === song.id);
    if (index !== -1) {
      setQueue(newQueue);
      setCurrentIndex(index);
      recordPlay(song); // Record play history
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    if (!queue.length) return;

    if (shuffle) {
      let random;
      do {
        random = Math.floor(Math.random() * queue.length);
      } while (random === currentIndex && queue.length > 1);

      setCurrentIndex(random);
    } else {
      if (currentIndex === queue.length - 1) {
        if (repeatMode === "all") {
          setCurrentIndex(0);
        } else {
          setIsPlaying(false);
        }
      } else {
        setCurrentIndex((i) => i + 1);
      }
    }
  };

  const prevSong = () => {
    if (!queue.length) return;

    if (currentIndex === 0) {
      if (repeatMode === "all") {
        setCurrentIndex(queue.length - 1);
      }
    } else {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleEnded = () => {
    if (repeatMode === "one") {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else {
      nextSong();
    }
  };

  const toggleShuffle = () => setShuffle((s) => !s);

  const toggleRepeat = () => {
    setRepeatMode((mode) =>
      mode === "off" ? "all" : mode === "all" ? "one" : "off"
    );
  };

  return (
    <PlayerContext.Provider
      value={{
        audioRef,
        currentSong,
        queue,
        isPlaying,
        currentTime,
        duration,
        volume,
        shuffle,
        repeatMode,
        setVolume,
        setCurrentTime,
        playSong,
        togglePlay,
        nextSong,
        prevSong,
        toggleShuffle,
        toggleRepeat,
        showRightPanel,
        setShowRightPanel,
      }}
    >
      {children}

      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={handleEnded}
      />
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext);
