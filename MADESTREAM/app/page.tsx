"use client";
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Heart } from "lucide-react";
import { Chat } from "../components/Chat";

const HLS_URL = process.env.NEXT_PUBLIC_HLS_URL || "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

export default function Page() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [liked, setLiked] = useState(false);
  const [viewers] = useState(6400);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      (video as HTMLVideoElement).src = HLS_URL;
    } else if (Hls.isSupported()) {
      const hls = new Hls({ lowLatencyMode: true });
      hls.loadSource(HLS_URL);
      hls.attachMedia(video);
      return () => hls.destroy();
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Tabs */}
      <div className="flex items-center gap-6 text-sm text-gray-300">
        {["Home","My Brands","My Communities","My Projects"].map((t)=>(
          <button key={t} className={`pb-2 border-b-2 ${t==="Home"?"border-accent text-white":"border-transparent hover:text-white"}`}>{t}</button>
        ))}
        <div className="ml-auto">
          <input className="bg-surface/60 rounded-xl px-3 py-2 text-sm outline-none border border-white/5 w-72" placeholder="Search anything…" />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Player */}
        <div className="col-span-12 lg:col-span-9 space-y-4">
          <div className="bg-black rounded-2xl overflow-hidden border border-white/5">
            <video ref={videoRef} className="w-full aspect-video" controls playsInline />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold">Smartphone Awards 2022!</h1>
              <button onClick={()=>setLiked(v=>!v)} className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-xl border ${liked?"bg-accent/20 border-accent shadow-glow":"border-white/10 hover:border-white/20"}`}>
                <Heart className={`w-4 h-4 ${liked?"fill-current":""}`} /> {liked?"Liked":"Like"}
              </button>
              <span className="text-sm text-gray-400">{viewers.toLocaleString()} viewers</span>
            </div>

            <div className="flex items-center gap-3">
              <img src="https://avatars.githubusercontent.com/u/583231?v=4" alt="pfp" className="w-10 h-10 rounded-full"/>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">META CRIT</span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded">ELITE</span>
                  <span className="text-xs text-gray-400">167k Followers</span>
                </div>
                <div className="text-sm text-gray-400">4.7M views · 2 months ago</div>
              </div>
              <button className="px-4 py-2 rounded-xl bg-accent text-white font-medium shadow-glow">Follow</button>
            </div>

            <div className="bg-surface/60 rounded-xl p-4 text-sm text-gray-300 border border-white/5">
              2022 was packed with incredible smartphones — from game‑changing flagships to unbeatable budget picks. <button className="text-gray-400 underline">Show more</button>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold">More like this</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {Array.from({length:8}).map((_,i)=> (
                <div key={i} className="bg-surface/60 rounded-xl overflow-hidden border border-white/5">
                  <div className="relative">
                    <div className="aspect-video bg-black/60" />
                    <span className="absolute top-2 left-2 text-[10px] bg-accent px-2 py-0.5 rounded">LIVE</span>
                    <span className="absolute top-2 right-2 text-[10px] bg-black/60 px-2 py-0.5 rounded">6.4K viewers</span>
                  </div>
                  <div className="p-3 space-y-1">
                    <div className="text-sm font-medium truncate">NEW 90 DAY FIANCE SEASON! 🔥</div>
                    <div className="text-[11px] text-gray-400 flex items-center gap-2">
                      <span>Meta Crit</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                      <span>Gaming</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                      <span>Adventure</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Chat */}
        <div className="col-span-12 lg:col-span-3">
          <Chat />
        </div>
      </div>
    </div>
  );
}