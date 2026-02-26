"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playHistory, setPlayHistory] = useState([]);
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [knownArtists, setKnownArtists] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Fetch latest data from MongoDB to ensure persistence after server restart
      const fetchLatestData = async () => {
        try {
          const res = await fetch("/api/user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: parsedUser.email, password: parsedUser.password, action: "login" }),
          });
          const data = await res.json();
          if (!data.error) {
            setUser(data.user);
            setPlayHistory(data.user.playHistory || []);
            setUserPlaylists(data.user.userPlaylists || []);
            setLikedSongs(data.user.likedSongs || []);
            setKnownArtists(data.user.knownArtists || []);
            localStorage.setItem("user", JSON.stringify(data.user));
          } else {
            // If error (e.g. password changed), clear local storage
            localStorage.removeItem("user");
            setUser(null);
          }
        } catch (e) {
          console.error("Failed to fetch latest user data:", e);
          // Fallback to local data if server is down
          setUser(parsedUser);
          setPlayHistory(parsedUser.playHistory || []);
          setUserPlaylists(parsedUser.userPlaylists || []);
          setLikedSongs(parsedUser.likedSongs || []);
          setKnownArtists(parsedUser.knownArtists || []);
        }
        setLoading(false);
      };
      fetchLatestData();
    } else {
      setLoading(false);
    }
  }, []);

  const syncToMongo = async (data, type) => {
    if (!user) return;
    try {
      await fetch("/api/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, data, type }),
      });
    } catch (e) {
      console.error("Failed to sync to MongoDB:", e);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, action: "login" }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setUser(data.user);
      setPlayHistory(data.user.playHistory || []);
      setUserPlaylists(data.user.userPlaylists || []);
      setLikedSongs(data.user.likedSongs || []);
      setKnownArtists(data.user.knownArtists || []);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Welcome back!");
    } catch (e) {
      toast.error(e.message);
    }
  };

  const signup = async (name, email, password) => {
    try {
      const res = await fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, action: "signup" }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Account created!");
    } catch (e) {
      toast.error(e.message);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast.success("Logged out");
  };

  const recordPlay = (song) => {
    if (!user) return;
    const newHistory = [song, ...playHistory.filter(s => s.id !== song.id)].slice(0, 50);
    setPlayHistory(newHistory);
    syncToMongo(newHistory, "history");
  };

  const createPlaylist = (name, description = "") => {
    if (!user) return;
    const newPlaylist = {
      id: `user-pl-${Date.now()}`,
      title: name,
      description: description,
      songs: [],
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=300&h=300&fit=crop",
    };
    const newPlaylists = [...userPlaylists, newPlaylist];
    setUserPlaylists(newPlaylists);
    syncToMongo(newPlaylists, "playlists");
    return newPlaylist;
  };

  const addSongToPlaylist = (playlistId, song) => {
    if (!user) return;
    const newPlaylists = userPlaylists.map(pl => {
      if (pl.id === playlistId) {
        if (!pl.songs.find(s => s.id === song.id)) {
          toast.success(`Added to ${pl.title}!`);
          return { ...pl, songs: [...pl.songs, song] };
        } else {
          toast.error("Song already in playlist");
        }
      }
      return pl;
    });
    setUserPlaylists(newPlaylists);
    syncToMongo(newPlaylists, "playlists");
  };

  const toggleLike = (song) => {
    if (!user) return;
    const isLiked = likedSongs.find(s => s.id === song.id);
    let newLiked;
    if (isLiked) {
      newLiked = likedSongs.filter(s => s.id !== song.id);
      toast.success("Removed from liked songs");
    } else {
      newLiked = [...likedSongs, song];
      toast.success("Added to liked songs!");
    }
    setLikedSongs(newLiked);
    syncToMongo(newLiked, "liked");
  };

  const addKnownArtist = (artist) => {
    if (!user) return;
    if (!knownArtists.find(a => a.slug === artist.slug)) {
      const newArtists = [...knownArtists, artist];
      setKnownArtists(newArtists);
      syncToMongo(newArtists, "artists");
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, login, signup, logout, 
      playHistory, recordPlay, 
      userPlaylists, createPlaylist, addSongToPlaylist,
      likedSongs, toggleLike,
      knownArtists, addKnownArtist
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
