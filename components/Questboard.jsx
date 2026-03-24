import React, { useState, useContext, useEffect } from "react";
import { QUEST_CONTEXT } from "../context/questContext";
import { QUESTS, QUEST_CATEGORIES, XP_PER_LEVEL } from "../lib/questData";
import QuestCard from "./QuestCard";
import DailyProgress from "./DailyProgress";
import Leaderboard from "./Leaderboard";
import TwitterConnectModal from "./TwitterConnectModal";
import VerifyPostModal from "./VerifyPostModal";
import VerifyFollowModal from "./VerifyFollowModal";

const Questboard = ({ user }) => {
  const { 
    getQuestStatus, 
    rankBadge, 
    customTitle, 
    twitterHandle, 
    connectTwitter, 
    disconnectTwitter,
    userXP,
    userLevel,
    levelUpData,
    setLevelUpData
  } = useContext(QUEST_CONTEXT);

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");
  const [showTwitterModal, setShowTwitterModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showHandleEntry, setShowHandleEntry] = useState(false);
  const [handleInput, setHandleInput] = useState("");
  const [twitterError, setTwitterError] = useState("");

  // Read twitter handle from URL after OAuth redirect
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const handle = params.get("twitter_handle");
    const err = params.get("twitter_error");
    if (handle) {
      connectTwitter(decodeURIComponent(handle));
      // Clean up URL
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, "", cleanUrl);
    }
    if (err) {
      setTwitterError(decodeURIComponent(err));
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  const handleConnectTwitter = () => {
    // Full-page redirect — avoids popup cookie issues on localhost
    window.location.href = "/api/auth/twitter/login";
  };

  // Filter quests
  const filteredQuests = QUESTS.filter((quest) => {
    // Category filter
    if (activeCategory !== "all" && quest.category !== activeCategory) {
      return false;
    }

    // Status filter
    if (activeFilter !== "all") {
      const status = getQuestStatus(quest);
      if (activeFilter === "completed" && status !== "completed") return false;
      if (activeFilter === "locked" && status !== "locked") return false;
      if (activeFilter === "open" && status !== "open") return false;
    }
    return true;
  });

  return (
    <section className="questboard-area pt-100 pb-140">
      <div className="container custom-container">
        

        <div className="row">
          
          {/* Main Content (Quests) */}
          <div className="col-lg-8">
            <div className="quest-main-content glass-card p-4 p-md-5" style={{ 
              background: "linear-gradient(145deg, rgba(0,0,0,0.85), rgba(0,0,0,0.95))", 
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "24px",
              backdropFilter: "blur(10px)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              marginBottom: "30px"
            }}>
              
              {/* Main Professional Heading */}
              <div className="quest-main-heading-container">
                <div className="quest-main-icon-wrapper">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#gold-gradient-all)"/>
                    <defs>
                      <linearGradient id="gold-gradient-all" x1="2" y1="2" x2="22" y2="21.02" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#D4AF37"/>
                        <stop offset="1" stopColor="#F7D05C"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <h1 className="quest-main-title">All Quests</h1>
              </div>

              {/* Header & Filters */}
              <div className="quest-board-header">
                <div className="quest-header-left">
                  <div className="quest-greeting" style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
                    <span>
                      Welcome back, {rankBadge?.icon} <span className="quest-user-name">{user?.name || user?.email?.split("@")[0] || "Explorer"}</span>
                      {customTitle && <span className="quest-custom-title"> [{customTitle}]</span>}! 👋
                    </span>
                    {twitterHandle ? (
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <span className="twitter-badge-btn" onClick={disconnectTwitter} title="Click to disconnect">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                          {twitterHandle}
                        </span>
                        <button className="verify-action-btn" onClick={() => setShowVerifyModal(true)}>
                          Verify Post
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-start" }}>
                        <button className="twitter-connect-btn" onClick={handleConnectTwitter}>
                          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                          Connect X Account
                        </button>
                        {twitterError && (
                          <span style={{ fontSize: "11px", color: "#ef4444" }}>⚠️ {twitterError}</span>
                        )}
                      </div>
                    )}
                  </div>
                  {/* Replaced Available Quests title with top heading */}
                </div>

              </div>

              {/* Quests Grid with Access Gate */}
              <div style={{ position: "relative" }}>
                {!twitterHandle && !user?.isAdmin && (
                  <div className="quest-access-lock-overlay">
                    <div className="lock-content">
                      <div className="lock-icon">𝕏</div>
                      <h3>Quests Locked</h3>
                      <p>Connect your X (Twitter) account to unlock quests and start earning XP.</p>
                    </div>
                  </div>
                )}

                <div className={`quest-grid ${(!twitterHandle && !user?.isAdmin) ? "quests-blurred" : ""}`}>
                  {filteredQuests.length > 0 ? (
                    filteredQuests.map((quest) => (
                      <QuestCard 
                        key={quest.id} 
                        quest={quest} 
                      />
                    ))
                  ) : (
                    <div className="quest-empty-state">
                      <h3>No quests found</h3>
                      <p>Try changing your filters or checking back later for new quests!</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Sidebar (Leaderboard & Progress) */}
          <div className="col-lg-4">
            <div className="quest-sidebar">
              {/* Refined XP Progress Bar */}
              <div className="glass-card mb-4 p-4" style={{ background: "linear-gradient(145deg, rgba(0,0,0,0.85), rgba(0,0,0,0.95))", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "15px" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "800", color: "#8c959f", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "4px" }}>
                      Level {userLevel}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "700", color: "#fff" }}>
                      Journey to Rank {userLevel + 1}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "18px", color: "#e6c35a", fontWeight: "800", display: "block" }}>
                      {XP_PER_LEVEL - (userXP % XP_PER_LEVEL)}
                    </span>
                    <span style={{ fontSize: "10px", color: "#6c757d", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      XP TO GO
                    </span>
                  </div>
                </div>
                
                <div style={{ height: "8px", background: "rgba(0,0,0,0.5)", borderRadius: "4px", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.6)", overflow: "hidden" }}>
                  <div 
                    style={{ 
                      width: `${(userXP % XP_PER_LEVEL)}%`,
                      height: "100%",
                      borderRadius: "4px",
                      background: "linear-gradient(90deg, #d4af37, #f7d05c)",
                      boxShadow: "0 0 10px rgba(212,175,55,0.4)",
                      transition: "width 0.5s ease-out"
                    }}
                  ></div>
                </div>
              </div>

              <DailyProgress />
              <Leaderboard />
            </div>
          </div>


        </div>
      </div>
      
      {/* Twitter Connect Modal */}
      {showTwitterModal && (
        <TwitterConnectModal
          onClose={() => setShowTwitterModal(false)}
          onConnect={connectTwitter}
        />
      )}





      {/* Default Verify Post Modal if opened from the top button */}
      {showVerifyModal && (
        <VerifyPostModal
          onClose={() => {
            setShowVerifyModal(false);
          }}
        />
      )}

      {/* Level Up Celebration Overlay */}
      {levelUpData.isShowing && (
        <div className="level-up-overlay" onClick={() => setLevelUpData({ ...levelUpData, isShowing: false })}>
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="particle"
              style={{
                left: '50%',
                top: '50%',
                '--x': `${(Math.random() - 0.5) * 800}px`,
                '--y': `${(Math.random() - 0.5) * 800}px`,
                animation: `particleExplode 1.5s forwards ${Math.random() * 0.5}s`
              }}
            ></div>
          ))}
          <div className="level-up-content">
            <div className="level-up-crown">👑</div>
            <div className="level-up-title">Level Up!</div>
            <div className="level-up-subtitle">{levelUpData.title} (Level {levelUpData.level})</div>
            <button 
              className="quest-action-btn quest-btn-open"
              style={{ padding: "12px 40px", fontSize: "18px" }}
              onClick={() => setLevelUpData({ ...levelUpData, isShowing: false })}
            >
              Continue Journey
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Questboard;
