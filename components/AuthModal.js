"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/app/context/AuthContext";

const AuthModal = () => {
  const { user, login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [savedEmails, setSavedEmails] = useState([]);

  useEffect(() => {
    const history = localStorage.getItem("loginHistory");
    if (history) {
      setSavedEmails(JSON.parse(history));
    }
  }, []);

  if (user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save email to local history for "dataset use" (quick select)
    if (!savedEmails.includes(formData.email)) {
      const newHistory = [formData.email, ...savedEmails].slice(0, 5);
      setSavedEmails(newHistory);
      localStorage.setItem("loginHistory", JSON.stringify(newHistory));
    }

    if (isLogin) {
      login(formData.email, formData.password);
    } else {
      signup(formData.name, formData.email, formData.password);
    }
  };

  const selectSavedEmail = (email) => {
    setFormData({ ...formData, email });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl transition-all duration-500">
      <div className="w-full max-w-md p-8 bg-card border border-white/10 rounded-3xl shadow-2xl space-y-8 animate-in fade-in zoom-in duration-500">
        
        {/* LOGO SECTION */}
        <div className="text-center space-y-2">
          <i className="bx bxl-spotify text-6xl text-green-500 animate-pulse"></i>
          <h2 className="text-3xl font-black tracking-tight text-foreground">
            {isLogin ? "Welcome back" : "Start listening"}
          </h2>
          <p className="text-foreground/50 text-sm font-medium">
            {isLogin ? "Enter your details to log in" : "Create an account to start your journey"}
          </p>
        </div>

        {/* FORM SECTION */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Full Name</label>
              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full bg-background border border-white/5 rounded-2xl p-4 text-foreground focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Email Address</label>
            <input
              required
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              className="w-full bg-background border border-white/5 rounded-2xl p-4 text-foreground focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            
            {/* SAVED CREDENTIALS DATASET */}
            {isLogin && savedEmails.length > 0 && (
              <div className="pt-2 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/30 ml-1">Recent Logins</p>
                <div className="flex flex-wrap gap-2">
                  {savedEmails.map((email) => (
                    <button
                      key={email}
                      type="button"
                      onClick={() => selectSavedEmail(email)}
                      className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1.5 rounded-full text-foreground/60 hover:text-foreground transition-all truncate max-w-[150px]"
                    >
                      {email}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Password</label>
            <input
              required
              type="password"
              placeholder="••••••••"
              className="w-full bg-background border border-white/5 rounded-2xl p-4 text-foreground focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-black font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-green-500/20 mt-4"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        {/* TOGGLE SECTION */}
        <div className="text-center pt-4 border-t border-white/5">
          <p className="text-foreground/50 text-sm font-medium">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-500 font-bold ml-2 hover:underline decoration-2 underline-offset-4"
            >
              {isLogin ? "Sign Up Free" : "Log In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
