// components/overlays/ChillOverlay.tsx
"use client"; // 👈 Add this because we use interactivity (onClick)

import { useState } from "react";
import { Heart, MessageCircle, Share2, Music, Eye, EyeOff } from "lucide-react";
import { VideoData } from "../../data/mock";
import { clsx } from "clsx";

export default function ChillOverlay({ data }: { data: VideoData }) {
  // State to control visibility of social stats
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="absolute inset-0 pointer-events-auto">
      
      {/* --- Toggle Button (Anti-Bias Control) --- */}
      <button 
        onClick={() => setShowStats(!showStats)}
        className="absolute right-4 top-24 z-20 flex items-center gap-2 px-3 py-1.5 bg-black/20 backdrop-blur-md rounded-full border border-white/10 text-xs font-bold text-white/70 transition hover:bg-white/10"
      >
        {showStats ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
        <span>{showStats ? "Hide Influence" : "View Stats"}</span>
      </button>

      {/* --- Right Interaction Bar (Hidden by default) --- */}
      <div className={clsx(
        "absolute right-2 bottom-32 flex flex-col items-center gap-6 transition-all duration-500 ease-in-out",
        showStats ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10 pointer-events-none" // Hide it initially
      )}>
        
        {/* Like */}
        <div className="flex flex-col items-center gap-1">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-full">
            <Heart className="w-8 h-8 text-white fill-white/20" />
          </div>
          <span className="text-xs font-bold text-white">{data.likes}</span>
        </div>
        
        {/* Comment */}
        <div className="flex flex-col items-center gap-1">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-full">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <span className="text-xs font-bold text-white">{data.comments}</span>
        </div>

        {/* Share */}
        <div className="p-3 bg-white/10 backdrop-blur-md rounded-full">
          <Share2 className="w-8 h-8 text-white" />
        </div>

        {/* Spinning Vinyl */}
        <div className="mt-4 w-12 h-12 bg-black border-[3px] border-[#1a1a1a] rounded-full flex items-center justify-center animate-spin-slow">
           <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500" />
        </div>
      </div>

      {/* --- Bottom Info Bar --- */}
      <div className="absolute left-4 bottom-8 right-20 text-white text-left">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-lg font-bold drop-shadow-md">{data.author}</h3>
        </div>
        
        <p className="text-sm mb-3 drop-shadow-md leading-relaxed">
          {data.description} <br/>
          <span className="font-bold opacity-80">{data.tags.join(' ')}</span>
        </p>

        <div className="flex items-center gap-2 opacity-90">
          <Music className="w-3 h-3" />
          <div className="text-xs">{data.music}</div>
        </div>
      </div>
    </div>
  );
}