// Quest Categories
export const QUEST_CATEGORIES = [
  { id: "all", label: "All Quests", icon: "" },
  { id: "onboarding", label: "Onboarding", icon: "" },
  { id: "engagement", label: "Engagement", icon: "" },
  { id: "discover", label: "Discover AMERO X", icon: "" },
  { id: "creator", label: "Creator Zone", icon: "" },
  { id: "rewards", label: "Reward Zone", icon: "" },
];

// Quest Types
export const QUEST_TYPES = {
  SOCIAL: "social",
  QUIZ: "quiz",
  VISIT: "visit",
  CREATIVE: "creative",
  REFERRAL: "referral",
};

// Quest Frequencies
export const QUEST_FREQUENCY = {
  ONCE: "once",
  DAILY: "daily",
  WEEKLY: "weekly",
};

// Quest Status
export const QUEST_STATUS = {
  OPEN: "open",
  COMPLETED: "completed",
  LOCKED: "locked",
  IN_REVIEW: "in_review",
  COOLDOWN: "cooldown",
};

// All Quests
export const QUESTS = [
  // ═══════════════ ONBOARDING ═══════════════
  {
    id: "onb_follow_x",
    title: "Follow AMERO X on X",
    description: "Follow our official X (Twitter) account to stay updated with the latest news.",
    xp: 50,
    category: "onboarding",
    type: QUEST_TYPES.SOCIAL,
    frequency: QUEST_FREQUENCY.ONCE,
    platform: "twitter",
    actionUrl: "https://x.com/AmeroXchain",
    prerequisites: [],
    verification: "follow",
    targetHandle: "@AmeroXchain",
  },
  {
    id: "onb_quiz_basics",
    title: "AMERO X Basics Quiz",
    description: "Test your knowledge about AMERO X fundamentals. Answer 3 questions correctly.",
    xp: 100,
    category: "onboarding",
    type: QUEST_TYPES.QUIZ,
    frequency: QUEST_FREQUENCY.ONCE,
    platform: "amerox",
    prerequisites: ["onb_follow_x"],
    verification: "quiz",
    quizQuestions: [
      {
        question: "What is the token symbol of AMERO X?",
        options: ["AMX", "ARX", "AEX", "AMR"],
        correct: 0,
      },
      {
        question: "Which network does AMERO X primarily target for high-speed swaps?",
        options: ["Ethereum", "Solana", "BNB Smart Chain (BSC)", "Polygon"],
        correct: 2,
      },
      {
        question: "What is the primary goal of the AMERO X Questboard?",
        options: ["Basic Trading", "Airdrop Gamification & Community Engagement", "Portfolio Tracking", "NFT Staking"],
        correct: 1,
      },
      {
        question: "What is the main utility of the AMX token in the ecosystem?",
        options: ["Just for trading", "Governance, Staking, and Fees", "Only for referrals", "No utility"],
        correct: 1,
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  QUESTS LIBRARY
  // ═══════════════════════════════════════════════════════════════════════

  // ═══════════════ ENGAGEMENT & MISSIONS ═══════════════

  {
    id: "miss_daily_post",
    title: "Daily Mission: Post on X",
    description: "Post a new tweet about AMERO X using our hashtag #AMEROX.",
    xp: 10,
    category: "engagement",
    type: QUEST_TYPES.SOCIAL,
    frequency: QUEST_FREQUENCY.DAILY,
    platform: "twitter",
    actionUrl: "https://x.com/compose/tweet",
    prerequisites: ["onb_follow_x"],
    verification: "hashtag",
    keyword: "#AMEROX",
  },
  {
    id: "miss_daily_likes",
    title: "Daily Mission: Like 5 Posts",
    description: "Spread the love by liking at least 5 posts from @AmeroXchain.",
    xp: 10, // 2 XP * 5
    category: "engagement",
    type: QUEST_TYPES.SOCIAL,
    frequency: QUEST_FREQUENCY.DAILY,
    platform: "twitter",
    actionUrl: "https://x.com/AmeroXchain",
    prerequisites: ["onb_follow_x"],
    verification: "hashtag",
    keyword: "@AmeroXchain",
  },
  {
    id: "miss_weekly_viral",
    title: "Weekly Mission: Go Viral",
    description: "Post a tweet about AMERO X that reaches 100+ likes or 50+ retweets.",
    xp: 100,
    category: "engagement",
    type: QUEST_TYPES.SOCIAL,
    frequency: QUEST_FREQUENCY.WEEKLY,
    platform: "twitter",
    actionUrl: "https://x.com/compose/tweet",
    prerequisites: ["onb_follow_x"],
    verification: "hashtag",
    keyword: "#AmeroX",
  },
  {
    id: "miss_weekly_impressions",
    title: "Weekly Mission: 1k Impressions",
    description: "Accumulate 1,000+ impressions across your AMERO X related posts this week.",
    xp: 150,
    category: "engagement",
    type: QUEST_TYPES.SOCIAL,
    frequency: QUEST_FREQUENCY.WEEKLY,
    platform: "twitter",
    actionUrl: null,
    prerequisites: ["onb_follow_x"],
    verification: "hashtag",
    keyword: "#AMX",
  },

  // ═══════════════ DISCOVER AMERO X ═══════════════

  {
    id: "disc_quiz_advanced",
    title: "Advanced Knowledge Quiz",
    description: "Prove your deep understanding of AMERO X tokenomics and technology.",
    xp: 150,
    category: "discover",
    type: QUEST_TYPES.QUIZ,
    frequency: QUEST_FREQUENCY.ONCE,
    platform: "amerox",
    prerequisites: [],
    verification: "quiz",
    quizQuestions: [
      {
        question: "What percentage of the total supply is allocated for the community airdrop pool?",
        options: ["5%", "10%", "15%", "20%"],
        correct: 1,
      },
      {
        question: "What is the total supply of AMX tokens in the ecosystem?",
        options: ["1 Million", "50 Million", "100 Million", "1 Billion"],
        correct: 2,
      },
      {
        question: "AMERO X uses which specific technology for its Hybrid DEX model?",
        options: ["Basic AMM", "Sovereign Account Abstraction", "Standard Orderbook", "Zk-Rollups Only"],
        correct: 1,
      },
      {
        question: "How is the XP multiplier calculated for hashtag missions?",
        options: ["Fixed per post", "Based on engagement: likes, retweets, and views", "Randomly assigned", "Based on followers count"],
        correct: 1,
      },
      {
        question: "What consensus approach does AMERO X's underlying architecture favor for scaling?",
        options: ["Pure Proof of Work", "Modular L2/L3 Consensus", "Pure Proof of Authority", "Simple Sidechain"],
        correct: 1,
      },
    ],
  },

  // ═══════════════ CREATOR ZONE ═══════════════


  // ═══════════════ REWARD ZONE ═══════════════
  {
    id: "reward_claim_airdrop",
    title: "Claim Your Airdrop",
    description: "Complete all onboarding quests and claim your 333 AMX airdrop tokens!",
    xp: 250,
    category: "rewards",
    type: QUEST_TYPES.VISIT,
    frequency: QUEST_FREQUENCY.ONCE,
    platform: "amerox",
    actionUrl: "/airdrop",
    prerequisites: ["onb_follow_x", "onb_quiz_basics"],
    verification: "visit",
  },
  {
    id: "reward_referral",
    title: "Invite a Friend",
    description: "Share your referral link on X and get a friend to connect their wallet on AMERO X.",
    xp: 100,
    category: "rewards",
    type: QUEST_TYPES.REFERRAL,
    frequency: QUEST_FREQUENCY.ONCE,
    platform: "twitter",
    actionUrl: "https://x.com/compose/tweet",
    prerequisites: ["onb_follow_x"],
    verification: "referral",
  },
  {
    id: "reward_weekly_raffle",
    title: "Weekly XP Raffle Entry",
    description: "Complete at least 5 quests this week to enter the weekly $50 AMX raffle.",
    xp: 0,
    category: "rewards",
    type: QUEST_TYPES.VISIT,
    frequency: QUEST_FREQUENCY.WEEKLY,
    platform: "amerox",
    actionUrl: null,
    prerequisites: ["reward_claim_airdrop"],
    verification: "auto",
  },
];

// Daily Challenge Config
export const DAILY_CHALLENGE = {
  target: 3,
  bonusXP: 20,
  label: "Daily Challenges",
};

// Platform Icons mapping
export const PLATFORM_ICONS = {
  twitter: { icon: "𝕏", color: "#fff", bg: "rgba(255,255,255,0.1)" },
  amerox: { icon: "⚡", color: "#d4af37", bg: "rgba(212,175,55,0.15)" },
};

// ═══════════════════════════════════════════════════════════════════════
//  TWITTER REWARDS SYSTEM CONSTANTS & LOGIC
// ═══════════════════════════════════════════════════════════════════════
export const XP_LOGIN     = 10;
export const XP_PER_LEVEL = 100;

// Base Engagement XP
export const XP_POST = 10;
export const XP_LIKE = 2;
export const XP_RETWEET = 5;
export const XP_REPLY = 7;

// Smart XP Variables
export const VIRAL_MULTIPLIER = 2;
export const ENGAGEMENT_THRESHOLDS = {
  likes: 100,
  retweets: 50,
  replies: 20
};

export const XP_REFERRAL_SIGNUP = 50; 
export const XP_REFERRAL_MILESTONE = 100;

export const RANKS = [
  { minLevel: 0,  icon: "🥉", tier: "Bronze",    title: "Lurker" },
  { minLevel: 2,  icon: "🥈", tier: "Silver",    title: "Tweeter" },
  { minLevel: 5,  icon: "🥇", tier: "Gold",      title: "Influencer" },
  { minLevel: 10, icon: "💎", tier: "Diamond",   title: "Crypto Hawk" },
  { minLevel: 20, icon: "👑", tier: "Platinum",  title: "Hash Lord" },
  { minLevel: 35, icon: "🔥", tier: "Legendary", title: "Twitter God" },
];

export const ACHIEVEMENT_DEFS = [
  { id: "first_steps",      icon: "🐣", name: "First Steps",       desc: "Complete your first quest",               bonus: 20  },
  { id: "on_fire",          icon: "🔥", name: "On Fire",           desc: "3-day streak",                            bonus: 50  },
  { id: "inferno",          icon: "🌋", name: "Inferno",           desc: "7-day streak",                            bonus: 100 },
  { id: "megaphone",        icon: "📢", name: "Megaphone",         desc: "10 quests completed",                     bonus: 75  },
  { id: "century",          icon: "💯", name: "Century",           desc: "Reach 100 total XP",                      bonus: 25  },
  { id: "liftoff",          icon: "🚀", name: "Liftoff",           desc: "Reach Level 5",                           bonus: 50  },
  { id: "royalty",          icon: "👑", name: "Royalty",           desc: "Reach Level 20",                          bonus: 200 },
  { id: "superstar",        icon: "⭐", name: "Superstar",         desc: "Reach 500 total XP",                      bonus: 150 },
];

export const SHOP_ITEMS = [
  { id: "custom_title",    name: "🏷️  Custom Title",     cost: 200, desc: "Set a custom title on your profile",        type: "title" },
  { id: "double_login",    name: "⚡ 2x XP Buff",        cost: 150, desc: "Double XP for your next 3 quests",          type: "buff" },
  { id: "streak_shield",   name: "🛡️  Streak Shield",    cost: 300, desc: "Protects your daily streak for 1 missed day", type: "shield" },
  { id: "xp_boost",        name: "🚀 XP Boost",          cost: 250, desc: "+50% XP on your next quest",                type: "boost" },
];

export function calcLevel(xp) { 
  return Math.floor(xp / XP_PER_LEVEL); 
}

export function getRank(level) {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r;
  }
  return rank;
}
