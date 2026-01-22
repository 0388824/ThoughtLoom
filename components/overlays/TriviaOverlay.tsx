// components/overlays/TriviaOverlay.tsx
import { ChevronLeft } from "lucide-react";
import { VideoData } from "../../data/mock";

export default function TriviaOverlay({ data }: { data: VideoData }) {
  return (
    <div className="absolute inset-0 pointer-events-auto">
      
      {/* --- Top: Live Scoreboard (Trivia Exclusive) --- */}
      <div className="absolute top-14 left-4 right-4 flex justify-between items-center">
        <div className="bg-red-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(220,38,38,0.5)]">
            Live Game
        </div>
        
        {/* Score Capsule */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full font-mono text-sm font-bold">
            <span className="text-yellow-400">LAL 102</span>
            <span className="text-white/30">|</span>
            <span className="text-white">GSW 98</span>
        </div>
      </div>

      {/* --- Right: Swipe Hint (Enter Stats Mode) --- */}
      {/* 提示用户向左滑动进入数据面板 */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1 pr-1 opacity-80 animate-pulse">
        <span className="text-[10px] font-bold tracking-widest text-cyan-400 writing-vertical-rl rotate-180">
            VIEW STATS
        </span>
        <ChevronLeft className="w-6 h-6 text-cyan-400" />
      </div>

      {/* --- Bottom: AI Caption --- */}
      <div className="absolute bottom-24 left-4 right-16">
        <div className="inline-flex items-center gap-1 mb-2">
            <span className="text-xs font-bold text-yellow-400">⚡ AI Insight</span>
        </div>
        <div className="bg-black/60 backdrop-blur-md border-l-2 border-yellow-400 p-3 rounded-r-lg">
            <p className="text-sm leading-relaxed">
                LeBron recognizes the switch and starts <span className="bg-white/90 text-purple-900 px-1 rounded font-bold text-xs mx-1">Mismatch Hunting</span> on Curry.
            </p>
        </div>
      </div>

    </div>
  );
}