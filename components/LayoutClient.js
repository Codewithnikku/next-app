"use client";

import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Seekbar from "./Seekbar";
import AuthModal from "./AuthModal";
import NowPlayingPanel from "./NowPlayingPanel";
import { useAuth } from "@/app/context/AuthContext";
import { usePlayer } from "@/app/context/PlayerContext";

export default function LayoutClient({ children }) {
  const { user, loading } = useAuth();
  const { currentSong, showRightPanel, setShowRightPanel } = usePlayer();

  if (loading) return null;

  return (
    <div className="relative group min-h-screen bg-background text-foreground">
      {!user && <AuthModal />}
      
      <input
        type="checkbox"
        id="sidebar-toggle"
        className="hidden group peer"
      />

      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 ml-0 md:ml-[80px] md:group-has-[:checked]:ml-[260px] transition-all duration-300 w-full pt-[72px] min-h-screen">
          <div className="p-4 md:p-8 pb-32">
            {children}
          </div>
          <div className="fixed bottom-0 left-0 right-0 z-50">
            <Seekbar />
          </div>
        </main>
      </div>
    </div>
  );
}
