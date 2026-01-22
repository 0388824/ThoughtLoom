// app/page.tsx
"use client";

import { useState } from "react";
import FeedContainer from "../components/FeedContainer";
import { Home as HomeIcon, FileText, Atom } from "lucide-react"; 
import { clsx } from "clsx";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'feed' | 'report' | 'galaxy'>('feed');

  return (
    // 👇 核心修改：使用 fixed inset-0 锁死整个页面，绝不可能左右晃
    <main className="fixed inset-0 w-full h-full bg-black overflow-hidden flex items-center justify-center">
      
      {/* --- Phone Frame (仅电脑显示外壳) --- */}
      {/* 手机上：w-full h-full */}
      {/* 电脑上：限制宽高，模拟手机 */}
      <div className="relative w-full h-full md:h-[844px] md:w-[390px] md:rounded-[40px] md:border-[8px] md:border-[#1f1f1f] md:shadow-2xl md:ring-1 md:ring-white/10 overflow-hidden bg-black">
        
        {/* Top Status Bar (仅电脑显示) */}
        <div className="hidden md:flex absolute top-0 z-50 w-full justify-between px-6 py-3 text-xs font-medium text-white/80 pointer-events-none mix-blend-difference">
          <span>9:41</span>
          <div className="flex gap-1">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* --- Main Content Area --- */}
        <div className="relative h-full w-full bg-black">
          
          {/* Feed */}
          {activeTab === 'feed' && (
            <div className="h-full w-full"> 
              <FeedContainer />
            </div>
          )}

          {/* Report (Placeholder) */}
          {activeTab === 'report' && (
            <div className="flex h-full w-full flex-col items-center justify-center text-white animate-in fade-in duration-300">
              <FileText className="w-12 h-12 text-yellow-400 mb-4" />
              <h1 className="text-xl font-bold">Today's Report</h1>
            </div>
          )}

          {/* Galaxy (Placeholder) */}
          {activeTab === 'galaxy' && (
            <div className="flex h-full w-full flex-col items-center justify-center text-white animate-in fade-in duration-300">
              <Atom className="w-12 h-12 text-purple-400 mb-4 animate-spin-slow" />
              <h1 className="text-xl font-bold text-purple-400">Thought Galaxy</h1>
            </div>
          )}

        </div>

        {/* --- Bottom Navigation (Liquid Glass v2) --- */}
        {/* 修改解析：
            1. md:absolute (电脑里绝对定位) vs fixed (手机上固定定位) -> 解决手机不显示问题
            2. bottom-0 (紧贴底部)
            3. h-[80px] (变矮了，更精致)
            4. bg-gradient-to-t from-black/60 to-transparent (底部渐变黑，防止文字看不清)
            5. "Glass Dock": 里面包了一层 div 专门做磨砂条
        */}
        <div className="fixed md:absolute bottom-0 left-0 right-0 z-[9999] pointer-events-none flex justify-center pb-6 md:pb-8">
            
            {/* 真正的磨砂玻璃条 (悬浮感) */}
            <div className="pointer-events-auto flex items-center justify-between gap-12 px-8 py-3 rounded-full bg-white/5 backdrop-blur-2xl backdrop-saturate-200 border border-white/10 shadow-2xl shadow-black/50">
                
                <button 
                    onClick={() => setActiveTab('feed')}
                    className={clsx(
                    "relative group p-1 transition-all duration-300",
                    activeTab === 'feed' ? "scale-110" : "opacity-50 hover:opacity-100"
                    )}
                >
                    <div className={clsx("absolute inset-0 bg-white/20 blur-lg rounded-full opacity-0 transition-opacity", activeTab === 'feed' && "opacity-100")} />
                    <HomeIcon className={clsx("w-6 h-6 relative z-10", activeTab === 'feed' ? "text-white" : "text-white")} />
                </button>

                <button 
                    onClick={() => setActiveTab('report')}
                    className={clsx(
                    "relative group p-1 transition-all duration-300",
                    activeTab === 'report' ? "scale-110" : "opacity-50 hover:opacity-100"
                    )}
                >
                     <div className={clsx("absolute inset-0 bg-yellow-400/20 blur-lg rounded-full opacity-0 transition-opacity", activeTab === 'report' && "opacity-100")} />
                    <FileText className={clsx("w-6 h-6 relative z-10", activeTab === 'report' ? "text-yellow-400" : "text-white")} />
                </button>

                <button 
                    onClick={() => setActiveTab('galaxy')}
                    className={clsx(
                    "relative group p-1 transition-all duration-300",
                    activeTab === 'galaxy' ? "scale-110" : "opacity-50 hover:opacity-100"
                    )}
                >
                     <div className={clsx("absolute inset-0 bg-purple-500/20 blur-lg rounded-full opacity-0 transition-opacity", activeTab === 'galaxy' && "opacity-100")} />
                    <Atom className={clsx("w-6 h-6 relative z-10", activeTab === 'galaxy' ? "text-purple-400" : "text-white")} />
                </button>

            </div>
        </div>

      </div>
    </main>
  );
}