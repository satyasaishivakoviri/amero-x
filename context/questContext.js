import React, { useState, useEffect, useContext, createContext, useMemo } from "react";
import { 
  QUESTS, 
  DAILY_CHALLENGE, 
  calcLevel, 
  getRank, 
  ACHIEVEMENT_DEFS
} from "../lib/questData";
import { CONTEXT } from "./index";

export const QUEST_CONTEXT = createContext();

// No mock users; real users only


export const QuestContext_Provider = ({ children }) => {
  const { address, notifySuccess, notifyError } = useContext(CONTEXT);

  const [userXP, setUserXP] = useState(0);
  const [completedQuests, setCompletedQuests] = useState({});
  const [dailyCompleted, setDailyCompleted] = useState(0);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [questLoading, setQuestLoading] = useState(false);
  const [userRank, setUserRank] = useState(null);
  const [levelUpData, setLevelUpData] = useState({ isShowing: false, level: 0, title: "" });
  const [referralCount, setReferralCount] = useState(0);
  const [canClaimDaily, setCanClaimDaily] = useState(false);
  const [userAchievements, setUserAchievements] = useState([]);
  const [customTitle, setCustomTitle] = useState("");
  const [twitterHandle, setTwitterHandle] = useState("");
  
  // RENAME: totalCompleted -> questSuccessCount
  const [questSuccessCount, setQuestSuccessCount] = useState(0);

  useEffect(() => {
    const count = Object.keys(completedQuests).filter(
      (id) => completedQuests[id] && completedQuests[id].status !== "in_review"
    ).length;
    setQuestSuccessCount(count);
  }, [completedQuests]);

  const userLevel = useMemo(() => calcLevel(userXP), [userXP]);
  const rankBadge = useMemo(() => getRank(userLevel), [userLevel]);

  const fetchWithAuth = async (url, options = {}) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };
    const baseUrl = "/api";
    return fetch(`${baseUrl}${url}`, { ...options, headers });
  };

  const getTodayKey = () => new Date().toISOString().split("T")[0];

  const loadUserData = async () => {
    const userKey = address ? address.toLowerCase() : "guest";
    try {
      const res = await fetchWithAuth("/v1/users/profile");
      if (res.ok) {
        const data = await res.json();
        setUserXP(data.xp || 0);
        setCompletedQuests(data.completedQuests || {});
        setTwitterHandle(data.twitterHandle || "");
        return;
      }
      const storedData = localStorage.getItem("questData_" + userKey);
      if (storedData) {
        const data = JSON.parse(storedData);
        setUserXP(data.xp || 0);
        setCompletedQuests(data.completedQuests || {});
        setTwitterHandle(data.twitterHandle || "");
      }
    } catch (error) {}
  };

  useEffect(() => { loadUserData(); }, [address]);

  // PERSISTENCE: Save to localStorage whenever critical data changes
  useEffect(() => {
    const userKey = address ? address.toLowerCase() : "guest";
    const dataToSave = {
      xp: userXP,
      completedQuests: completedQuests,
      twitterHandle: twitterHandle
    };
    localStorage.setItem("questData_" + userKey, JSON.stringify(dataToSave));
    
    // Also try to sync with "backend" mock
    fetchWithAuth("/v1/users/profile", {
      method: "PATCH",
      body: JSON.stringify(dataToSave)
    }).catch(() => {});

  }, [userXP, completedQuests, twitterHandle, address]);

  const completeQuest = async (questId) => {
    setQuestLoading(true);
    const quest = QUESTS.find(q => q.id === questId);
    const xpToAdd = quest ? quest.xp : 100;

    // If it's a Twitter quest, namespace it with the current handle
    const isTwitterQuest = quest?.platform === "twitter";
    const storageKey = isTwitterQuest && twitterHandle ? `${questId}_${twitterHandle}` : questId;

    const updated = { ...completedQuests, [storageKey]: { completedAt: new Date().toISOString() } };
    setCompletedQuests(updated);
    setUserXP(prev => prev + xpToAdd);
    notifySuccess(`+${xpToAdd} XP! Quest Complete! 🎉`);
    setQuestLoading(false);
    return true;
  };

  const getQuestStatus = (quest) => {
    const isTwitterQuest = quest?.platform === "twitter";
    const storageKey = isTwitterQuest && twitterHandle ? `${quest.id}_${twitterHandle}` : quest.id;
    
    if (completedQuests[storageKey]) return "completed";
    return "open";
  };

  // Generate Leaderboard
  const loadLeaderboard = () => {
    // Generate a few random users for visual variety
    const activeUser = {
      address: address || "guest",
      displayName: twitterHandle || "You",
      xp: userXP,
      questsCompleted: questSuccessCount,
      isCurrentUser: true,
      customTitle: customTitle
    };

    // Only display REAL users
    // For now, this just tracks the currently connected user since there's no backend DB.
    // If a backend is added later, fetch the list of top users and replace this line.
    const allUsers = [activeUser];

    // Sort descending by XP
    allUsers.sort((a, b) => b.xp - a.xp);

    // Find current user's rank
    const myIndex = allUsers.findIndex(u => u.isCurrentUser);
    if (myIndex !== -1) setUserRank(myIndex + 1);

    setLeaderboard(allUsers);
  };

  useEffect(() => {
    loadLeaderboard();
  }, [userXP, questSuccessCount, twitterHandle, address, customTitle]);

  return (
    <QUEST_CONTEXT.Provider
      value={{
        userXP,
        userLevel,
        rankBadge,
        userAchievements,
        customTitle,
        twitterHandle,
        completedQuests,
        dailyCompleted,
        dailyStreak,
        leaderboard,
        userRank,
        questLoading,
        questSuccessCount, // RENAME
        isQuestLocked: () => false,
        isOnCooldown: () => false,
        getQuestStatus,
        levelUpData,
        setLevelUpData,
        referralCount,
        completeQuest,
        submitCreativeQuest: async () => true,
        loadLeaderboard,
        connectTwitter: (h) => setTwitterHandle(h),
        disconnectTwitter: () => {
          setTwitterHandle("");
          // Note: we don't delete the namespaced completed quests.
          // They stay in localStorage so if the user reconnects the SAME hande,
          // it remembers they already did it!
        },
        addEngageXP: (xp) => setUserXP(userXP + xp),
        canClaimDaily,
        claimDailyLogin: () => {},
      }}
    >
      {children}
    </QUEST_CONTEXT.Provider>
  );
};

