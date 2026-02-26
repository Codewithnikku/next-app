"use client";

import React, { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const CreatePlaylistPage = () => {
  const { createPlaylist } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter a playlist name");
      return;
    }

    const newPlaylist = createPlaylist(name, description);
    toast.success(`Playlist "${name}" created!`);
    router.push("/");
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
          Create New Playlist
        </h1>
        <p className="text-foreground/50 font-medium">
          Give your playlist a name and description to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* IMAGE PREVIEW (Placeholder) */}
          <div className="w-48 h-48 bg-card rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-2xl group cursor-pointer hover:bg-white/5 transition-all">
             <i className="bx bx-music text-6xl text-foreground/20 group-hover:text-green-500/50 transition-colors"></i>
             <span className="text-xs font-bold uppercase tracking-widest text-foreground/30 mt-4">Choose Image</span>
          </div>

          {/* INPUTS */}
          <div className="flex-1 w-full space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Playlist Name</label>
              <input
                type="text"
                placeholder="My Awesome Playlist"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-card border border-white/5 rounded-2xl p-4 text-foreground text-lg font-bold focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Description (Optional)</label>
              <textarea
                placeholder="Tell us about your playlist..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-card border border-white/5 rounded-2xl p-4 text-foreground text-sm font-medium focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all h-32 resize-none"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-8">
          <button
            type="submit"
            className="bg-green-500 text-black px-10 py-4 rounded-full font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-green-500/20"
          >
            Create Playlist
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="bg-white/5 hover:bg-white/10 text-foreground px-10 py-4 rounded-full font-black transition-all"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* SUGGESTIONS PREVIEW */}
      <div className="pt-12 border-t border-white/5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-6">Tips for a great playlist</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <li className="flex gap-4 p-4 bg-card/40 rounded-2xl border border-white/5">
            <i className="bx bx-check-circle text-green-500 text-xl mt-0.5"></i>
            <div>
              <p className="text-sm font-bold">Use descriptive names</p>
              <p className="text-xs text-foreground/50 mt-1">Names like "Morning Focus" or "Late Night Drive" help you find what you're looking for.</p>
            </div>
          </li>
          <li className="flex gap-4 p-4 bg-card/40 rounded-2xl border border-white/5">
            <i className="bx bx-check-circle text-green-500 text-xl mt-0.5"></i>
            <div>
              <p className="text-sm font-bold">Add descriptions</p>
              <p className="text-xs text-foreground/50 mt-1">Share the mood or theme of your collection with yourself or others.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CreatePlaylistPage;
