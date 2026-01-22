// data/mock.ts

export type VideoMode = 'chill' | 'focus' | 'trivia';

export interface VideoData {
  id: string;
  url: string;
  mode: VideoMode;
  author: string;
  description: string;
  tags: string[];
  music: string;
  likes: string;
  comments: string;
  // 👇 动态 AI 数据字段
  aiContext?: {
    tagline: string;  // 顶部标签 (如 MARKET WATCH)
    ticker: string;   // 核心展示 (如 NVDA, TSLA)
    score: string;    // 数据变化 (如 +4.2%, -1.2%)
    analysis: string; // 具体的 AI 分析结论
  };
}

export const VIDEO_FEED_DATA: VideoData[] = [
  // --- 视频 1: 猫咪 (Chill) ---
  {
    id: 'v1',
    url: '/videos/chill.mp4',
    mode: 'chill',
    author: '@CuteCatsDaily',
    description: 'Me when I try to work on a Monday morning 😹',
    tags: ['#cat', '#mondaymood'],
    music: 'Original Sound',
    likes: '1.2M',
    comments: '8.4K'
  },
  
  // --- 视频 2: NVIDIA (Focus) ---
  {
    id: 'v2',
    url: '/videos/focus.mp4',
    mode: 'focus',
    author: '@StockMaster_Pro',
    description: 'NVIDIA chart looks unstoppable! 🚀',
    tags: ['#stocks', '#nvda'],
    music: 'Market Watch Daily',
    likes: '12K',
    comments: '342',
    aiContext: {
      tagline: 'MARKET WATCH',
      ticker: 'NVDA',
      score: '▲ 4.2%',
      analysis: 'Correlation ≠ Causation detected in volume spike.'
    }
  },
  
  // --- 视频 3: Lakers (Trivia) ---
  {
    id: 'v3',
    url: '/videos/trivia.mp4',
    mode: 'trivia',
    author: '@NBA_Highlights',
    description: 'LeBron reading the defense like a book 📖',
    tags: ['#lakers', '#lebron'],
    music: 'NBA on TNT Theme',
    likes: '24K',
    comments: '842',
    aiContext: {
      tagline: 'LIVE GAME',
      ticker: 'LAL vs GSW',
      score: '102 - 98',
      analysis: 'LeBron recognizes the switch and starts Mismatch Hunting.'
    }
  },

  // --- 视频 4: TESLA (Focus - 复用模具!) ---
  {
    id: 'v4',
    url: '/videos/focus.mp4', // 演示用，暂时复用同一个视频文件
    mode: 'focus',            // 👈 再次使用 Focus 模式
    author: '@ElonFan_99',
    description: 'Robotaxi delay impact analysis 📉',
    tags: ['#tsla', '#ev'],
    music: 'Tech News Daily',
    likes: '5K',
    comments: '120',
    aiContext: {              // 👈 填入完全不同的数据
      tagline: 'TECH ALERT',
      ticker: 'TSLA',
      score: '▼ 1.5%',        // 甚至是跌幅
      analysis: 'Short-term sentiment bearish due to delay concerns.'
    }
  }
];