"use client";

import React, { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { signInWithPopup, onAuthStateChanged, signOut, User } from "firebase/auth";
import { db, auth, googleProvider } from "@/lib/firebase";

export function PlayerStatus() {
  const [user, setUser] = useState<User | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const walletRef = doc(db, "users", user.uid); 
    const unsubscribeDB = onSnapshot(walletRef, (docSnap) => {
      if (docSnap.exists()) {
        setBalance(docSnap.data().balance);
      }
    });
    return () => unsubscribeDB();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Gagal login:", error);
    }
  };

  const handleLogout = () => {
    if (isGuest) {
      setIsGuest(false);
    } else {
      signOut(auth);
    }
  };

  // Efek Teks Transparan Ukiran Kaca
  const glassText = "text-white/50 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]";
  const glassTextMuted = "text-white/40 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]";
  const glassTextHighlight = "text-cyan-200/60 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]";

  return (
    <div className="relative max-w-md w-full font-mono">
      
      <style>{`
        @keyframes mist-float {
          0% { transform: translateX(-20%) translateY(0); opacity: 0.3; }
          50% { transform: translateX(20%) translateY(-5px); opacity: 0.6; }
          100% { transform: translateX(-20%) translateY(0); opacity: 0.3; }
        }
      `}</style>

      {/* --- BORDER & SHADOW KACA ES --- */}
      <div className="absolute top-0 left-0 z-0 h-full w-full rounded-2xl bg-white/5 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(255,255,255,0.1)]" />

      {/* --- KACA DISTORSI + ASAP DINGIN --- */}
      <div
        className="absolute inset-[1px] isolate -z-10 overflow-hidden rounded-[15px]"
        style={{ backdropFilter: 'blur(4px) url("#ice-glass")' }}
      >
        <div 
          className="absolute -top-[20%] -left-[20%] w-[150%] h-[60%] bg-cyan-200/20 blur-[40px] rounded-full pointer-events-none" 
          style={{ animation: 'mist-float 8s ease-in-out infinite' }} 
        />
        <div 
          className="absolute -bottom-[20%] -right-[20%] w-[150%] h-[60%] bg-white/20 blur-[40px] rounded-full pointer-events-none" 
          style={{ animation: 'mist-float 12s ease-in-out infinite reverse' }} 
        />
      </div>

      {/* --- KONTEN STATUS PLAYER --- */}
      <div className="pointer-events-none relative z-10 p-6 sm:p-8 min-h-[300px] flex flex-col justify-center">
        
        {!user && !isGuest ? (
          <div className="text-center space-y-6 pointer-events-auto">
            <h2 className={`text-3xl font-bold tracking-widest ${glassText}`}>
              SYSTEM LOCKED
            </h2>
            <p className={`text-sm font-bold tracking-wider ${glassTextMuted}`}>AUTHORIZATION REQUIRED</p>
            
            <div className="space-y-3 pt-2">
              <button 
                onClick={handleLogin}
                className={`px-6 py-3 w-full bg-white/5 border border-white/20 hover:bg-white/10 transition-all rounded-lg font-bold tracking-widest cursor-pointer ${glassText}`}
                style={{ boxShadow: "inset 0 1px 2px rgba(255,255,255,0.3)" }}
              >
                [ SYNC DATA ]
              </button>
              <button 
                onClick={() => setIsGuest(true)}
                className={`px-6 py-2 w-full bg-transparent border border-white/10 hover:bg-white/5 transition-all rounded-lg font-bold tracking-widest cursor-pointer text-[11px] ${glassTextMuted}`}
              >
                [ ACCESS AS GUEST ]
              </button>
            </div>
          </div>
        ) : (
          
          <div className="w-full pointer-events-auto">
            {/* Header Profil */}
            <div className="border-b border-white/10 pb-4 mb-5 flex justify-between items-end" style={{ boxShadow: "0 1px 0 rgba(255,255,255,0.2)" }}>
              <div>
                <h2 className={`text-2xl font-bold tracking-wider uppercase ${glassText}`}>
                  {isGuest ? "GUEST PLAYER" : (user?.displayName || "Unknown Player")} 
                </h2>
                <p className={`text-xs tracking-widest mt-1.5 font-bold ${glassTextMuted}`}>
                  CLASS: {isGuest ? "OBSERVER" : "WEB DEVELOPER"}
                </p>
                <p className={`text-xs tracking-widest mt-0.5 font-bold ${glassTextMuted}`}>
                  UID: {isGuest ? "ANON-0000" : user?.uid.substring(0,8)}...
                </p>
              </div>
              <button 
                onClick={handleLogout} 
                className={`text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded hover:bg-white/10 transition-all cursor-pointer font-bold tracking-wider ${glassTextMuted}`}
              >
                LOGOUT
              </button>
            </div>

            {/* Status Fisik (Tinggi, Berat, Kalori) */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="flex flex-col items-center justify-center bg-white/5 p-2 rounded-lg border border-white/10 text-center">
                <span className={`text-[9px] tracking-wider font-bold mb-1 ${glassTextMuted}`}>HEIGHT</span>
                <span className={`text-sm font-bold ${glassText}`}>{isGuest ? "???" : "175"} <span className="text-[10px]">cm</span></span>
              </div>
              <div className="flex flex-col items-center justify-center bg-white/5 p-2 rounded-lg border border-white/10 text-center">
                <span className={`text-[9px] tracking-wider font-bold mb-1 ${glassTextMuted}`}>WEIGHT</span>
                <span className={`text-sm font-bold ${glassText}`}>{isGuest ? "???" : "70"} <span className="text-[10px]">kg</span></span>
              </div>
              <div className="flex flex-col items-center justify-center bg-white/5 p-2 rounded-lg border border-white/10 text-center">
                <span className={`text-[9px] tracking-wider font-bold mb-1 ${glassTextHighlight}`}>BURNED</span>
                <span className={`text-sm font-bold ${glassTextHighlight}`}>{isGuest ? "???" : "450"} <span className="text-[10px]">kcal</span></span>
              </div>
            </div>

            {/* Saldo Wallet */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl relative overflow-hidden">
              <h3 className={`text-[11px] tracking-widest mb-1 font-bold ${glassTextMuted}`}>AVAILABLE BALANCE</h3>
              <p className={`text-2xl font-bold mt-1 tracking-tight ${glassText}`}>
                {isGuest 
                  ? "Rp 0" 
                  : balance === null 
                  ? "Scanning..." 
                  : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(balance)}
              </p>
              <p className={`text-[9px] mt-2 font-bold tracking-wider ${glassTextMuted}`}>
                {isGuest ? "READ-ONLY MODE" : "SYNCED WITH RANDOMHUB WALLET"}
              </p>
            </div>

            {/* Quest Log / Histori Transaksi (Dummy Data) */}
            <div className="mt-5 border-t border-white/10 pt-4" style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)" }}>
              <h3 className={`text-[10px] tracking-widest mb-3 font-bold ${glassTextMuted}`}>RECENT QUESTS / LOGS</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] bg-white/5 px-3 py-2 rounded border border-white/5">
                  <span className={`font-bold ${glassText}`}>[CONSUMABLE] Dua Pintu Coffee</span>
                  <span className="text-red-200/60 font-bold drop-shadow-sm">- Rp 35.000</span>
                </div>
                <div className="flex justify-between items-center text-[10px] bg-white/5 px-3 py-2 rounded border border-white/5">
                  <span className={`font-bold ${glassText}`}>[MAINTENANCE] AHASS Motor Service</span>
                  <span className="text-red-200/60 font-bold drop-shadow-sm">- Rp 125.000</span>
                </div>
                <div className="flex justify-between items-center text-[10px] bg-white/5 px-3 py-2 rounded border border-white/5">
                  <span className={`font-bold ${glassText}`}>[CONSUMABLE] Nasi Goreng</span>
                  <span className="text-red-200/60 font-bold drop-shadow-sm">- Rp 20.000</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* FILTER SVG DISTORSI */}
      <svg className="hidden">
        <defs>
          <filter id="ice-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.04 0.04" numOctaves="1" seed="2" result="turbulence">
              <animate attributeName="baseFrequency" values="0.04 0.04; 0.03 0.05; 0.04 0.04" dur="15s" repeatCount="indefinite" />
            </feTurbulence>
            <feGaussianBlur in="turbulence" stdDeviation="1" result="blurredNoise" />
            <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="30" xChannelSelector="R" yChannelSelector="B" result="displaced" />
            <feGaussianBlur in="displaced" stdDeviation="1.5" result="finalBlur" />
            <feComposite in="finalBlur" in2="finalBlur" operator="over" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}