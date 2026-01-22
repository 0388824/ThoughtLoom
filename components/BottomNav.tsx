"use client";

import { Home, FileText, Atom } from "lucide-react";
import { useState } from "react";

export default function BottomNav() {
  const [activeTab, setActiveTab] = useState('feed');

  // 图标样式：选中白色，未选中灰色
  const getIconClass = (id: string) => 
    `w-7 h-7 transition-colors duration-200 ${activeTab === id ? "text-white" : "text-white/40"}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-t border-white/10 pb-6 pt-4 px-6">
      {/* max-w-xs 让三个图标距离适中，不会分得太开 */}
      <div className="flex justify-between items-center max-w-xs mx-auto">
        
        {/* 1. Feed */}
        <button onClick={() => setActiveTab('feed')} className="p-2">
          <Home className={getIconClass('feed')} />
        </button>

        {/* 2. Today's Report */}
        <button onClick={() => setActiveTab('report')} className="p-2">
          <FileText className={getIconClass('report')} />
        </button>

        {/* 3. Galaxy */}
        <button onClick={() => setActiveTab('galaxy')} className="p-2">
          <Atom className={getIconClass('galaxy')} />
        </button>

      </div>
    </div>
  );
}