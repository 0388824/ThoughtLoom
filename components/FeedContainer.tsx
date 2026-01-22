"use client";

import { useState, useRef } from "react";
import { VIDEO_FEED_DATA } from "../data/mock";
import ChillOverlay from "./overlays/ChillOverlay";
import FocusOverlay from "./overlays/FocusOverlay";
import TriviaOverlay from "./overlays/TriviaOverlay";

export default function FeedContainer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, clientHeight } = containerRef.current;
      const index = Math.round(scrollTop / clientHeight);
      if (index !== activeIndex) {
        setActiveIndex(index);
      }
    }
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-[100dvh] w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar bg-black"
    >
      {VIDEO_FEED_DATA.map((video, index) => {
        const isActive = index === activeIndex;
        return (
          <div 
            key={video.id} 
            className="relative h-[100dvh] w-full snap-start snap-always bg-black flex-shrink-0"
          >
            {/* 视频层 */}
            <video
              src={video.url}
              className="absolute inset-0 h-full w-full object-cover z-0"
              loop
              muted
              playsInline
              ref={(el) => {
                if (el) {
                  isActive ? el.play().catch(() => {}) : el.pause();
                  if (!isActive) el.currentTime = 0; 
                }
              }}
            />

            {/* 遮罩层 (让文字更清晰) */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60 z-10 pointer-events-none" />
            
            {/* UI 层 (Z-20 保证在视频上面) */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              {video.mode === 'chill' && <ChillOverlay data={video} />}
              {video.mode === 'focus' && <FocusOverlay data={video} />}
              {video.mode === 'trivia' && <TriviaOverlay data={video} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}