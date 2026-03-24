import React, { useContext } from "react";
import { QUEST_CONTEXT } from "../context/questContext";
import { DAILY_CHALLENGE } from "../lib/questData";

const DailyProgress = () => {
  const { dailyCompleted, dailyStreak, userXP, questSuccessCount, canClaimDaily, claimDailyLogin } =
    useContext(QUEST_CONTEXT);

  const progress = Math.min(dailyCompleted, DAILY_CHALLENGE.target);
  const progressPercent = (progress / DAILY_CHALLENGE.target) * 100;
  const isComplete = progress >= DAILY_CHALLENGE.target;

  return (
    <div className="glass-card quest-daily-progress mb-4 p-4">
      {/* XP Display */}
      <div className="daily-xp-display">
        <div className="daily-xp-icon">⚡</div>
        <div className="daily-xp-info">
          <span className="daily-xp-value">{userXP.toLocaleString()}</span>
          <span className="daily-xp-label">Total XP</span>
        </div>
      </div>

      {/* Separator */}
      <div className="gradient-divider"></div>

      {/* Daily Challenge */}
      <div className="daily-challenge-section">
        <div className="daily-challenge-header">
          <span className="daily-challenge-title">
            🎯 {DAILY_CHALLENGE.label}
          </span>
          <span className="daily-challenge-count">
            {progress}/{DAILY_CHALLENGE.target}
          </span>
        </div>
        <div className="daily-progress-bar-track">
          <div
            className={`daily-progress-bar-fill ${isComplete ? "daily-bar-complete" : ""}`}
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        {isComplete ? (
          <span className="daily-bonus-text">
            ✅ +{DAILY_CHALLENGE.bonusXP} XP Daily Bonus Earned!
          </span>
        ) : (
          <span className="daily-hint-text">
            Complete {DAILY_CHALLENGE.target - progress} more quest{DAILY_CHALLENGE.target - progress !== 1 ? "s" : ""} for +{DAILY_CHALLENGE.bonusXP} XP bonus
          </span>
        )}
      </div>

      {/* Daily Reward Claim */}
      <div className="daily-claim-section mt-4 mb-3" style={{ textAlign: "center" }}>
        {canClaimDaily ? (
          <button 
            onClick={claimDailyLogin} 
            className="quest-action-btn w-100" 
            style={{ 
              padding: '12px', fontSize: '15px', 
              background: 'linear-gradient(90deg, #d4af37, #f7d05c)', 
              color: '#000', fontWeight: '800', border: 'none', borderRadius: '8px',
              textTransform: 'uppercase', letterSpacing: '1px', cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
            }}
          >
            🎁 Claim Daily Login (+10 XP)
          </button>
        ) : (
          <div className="claimed-status p-3 rounded" style={{ 
            background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.3)', 
            color: '#2ecc71', fontSize: '14px', textAlign: 'center', fontWeight: 'bold' 
          }}>
            ✅ Daily Reward Claimed!
          </div>
        )}
      </div>

      {/* Separator */}
      <div className="gradient-divider"></div>

      {/* Stats */}
      <div className="daily-stats-row">
        <div className="daily-stat">
          <span className="daily-stat-value">{questSuccessCount}</span>
          <span className="daily-stat-label">Completed</span>
        </div>
        <div className="daily-stat">
          <span className="daily-stat-value">{dailyStreak}</span>
          <span className="daily-stat-label">Day Streak</span>
        </div>
      </div>
    </div>
  );
};

export default DailyProgress;
