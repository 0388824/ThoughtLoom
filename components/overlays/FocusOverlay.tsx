// components/overlays/FocusOverlay.tsx
import { ArrowLeft, Activity } from "lucide-react";
import { VideoData } from "../../data/mock";
import { clsx } from "clsx";

export default function FocusOverlay({ data }: { data: VideoData }) {
  // 安全读取数据
  const ai = data.aiContext || { 
    tagline: 'ANALYSIS', ticker: 'N/A', score: '-', analysis: 'No data' 
  };

  // 判断是涨还是跌 (根据箭头或负号)
  const isNegative = ai.score.includes('▼') || ai.score.includes('-');

  return (
    <div className="absolute inset-0 pointer-events-auto flex flex-col justify-between p-4">
      
      {/* Top Bar */}
      <div className="mt-12 w-full flex items-center justify-between bg-black/40 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2">
        <div className="flex items-center gap-2">
            <Activity className={clsx("w-4 h-4", isNegative ? "text-red-500" : "text-green-400")} />
            <span className="font-bold text-sm tracking-wider uppercase">{ai.tagline}</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="font-bold text-sm">{ai.ticker}</span>
            <span className={clsx(
              "text-xs px-1.5 py-0.5 rounded font-bold",
              isNegative ? "text-red-500 bg-red-500/10" : "text-green-400 bg-green-400/10"
            )}>
              {ai.score}
            </span>
        </div>
      </div>

      {/* Bottom Logic Docker */}
      <div className="mb-20 w-full">
        <div className={clsx("mb-4 pl-2 border-l-2", isNegative ? "border-red-500" : "border-green-500")}>
            <h3 className="font-bold text-lg leading-tight">{data.author}</h3>
            <p className="text-xs text-white/70 mt-1 max-w-[80%]">{data.description}</p>
        </div>

        <div className={clsx(
            "w-full backdrop-blur-xl border border-l-4 rounded-r-xl p-4 shadow-2xl cursor-pointer active:scale-[0.98] transition-transform",
            isNegative 
              ? "bg-[#140a0a]/90 border-red-500/30 border-l-red-500" 
              : "bg-[#0a140f]/90 border-green-500/30 border-l-green-500"
        )}>
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className={clsx("w-2 h-2 rounded-full animate-pulse", isNegative ? "bg-red-500" : "bg-green-400")} />
                        <span className={clsx("text-[10px] font-bold tracking-widest uppercase", isNegative ? "text-red-400" : "text-green-400")}>
                          AI Analysis Ready
                        </span>
                    </div>
                    {/* 👇 动态显示具体分析 */}
                    <p className="text-sm font-bold text-white leading-tight pr-2">
                      "{ai.analysis}"
                    </p>
                </div>
                
                <div className="flex flex-col items-center justify-center pl-4 border-l border-white/10 text-white/50">
                    <ArrowLeft className="w-5 h-5 animate-pulse" />
                    <span className="text-[9px] font-bold writing-vertical-rl mt-1">OPEN</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}