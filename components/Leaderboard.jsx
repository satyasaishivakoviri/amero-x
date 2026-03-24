import React, { useContext } from "react";
import { QUEST_CONTEXT } from "../context/questContext";
import { calcLevel, getRank } from "../lib/questData";

const Leaderboard = () => {
  const { leaderboard, userRank, address } = useContext(QUEST_CONTEXT);

  return (
    <div className="glass-card leaderboard-card">
      <div className="leaderboard-header">
        <h3 className="leaderboard-title">🏆 Global Rankings</h3>
        {userRank && (
          <div className="user-rank-status">
            Your Position: <span className="rank-value">#{userRank}</span>
          </div>
        )}
      </div>

      <div className="leaderboard-table-wrap custom-scrollbar">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th className="text-center">Rank</th>
              <th>Explorer</th>
              <th className="text-center">Quests</th>
              <th className="text-right">Total XP</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length === 0 ? (
              <tr>
                <td colSpan="4" className="leaderboard-empty">
                  Initializing rankings... 🚀
                </td>
              </tr>
            ) : (
              leaderboard.map((user, idx) => {
                const lvl = calcLevel(user.xp);
                const rBadge = getRank(lvl);
                const isMe = user.isCurrentUser;

                return (
                  <tr
                    key={user.address}
                    className={`leaderboard-row ${isMe ? "is-me" : ""} ${idx < 3 ? `top-tier tier-${idx + 1}` : ""}`}
                  >
                    <td className="leaderboard-rank text-center">
                      <div className="rank-container">
                        {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                      </div>
                    </td>
                    <td className="leaderboard-user">
                      <div className="user-info-cell">
                        <div className="user-main">
                          <span className="user-name">
                            {user.displayName}
                            {isMe && <span className="me-badge">YOU</span>}
                          </span>
                          {user.customTitle && (
                            <span className="user-tag">{user.customTitle}</span>
                          )}
                        </div>
                        <div className="user-sub">
                          <span className="rank-icon">{rBadge.icon}</span>
                          <span className="rank-tier">{rBadge.tier}</span>
                          <span className="rank-lvl">• Level {lvl}</span>
                        </div>
                      </div>
                    </td>
                    <td className="leaderboard-quests text-center">
                      <span className="quest-count">{user.questsCompleted}</span>
                    </td>
                    <td className="leaderboard-xp text-right">
                      <span className="xp-value">{user.xp.toLocaleString()}</span>
                      <span className="xp-label">XP</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .leaderboard-card {
          border-radius: 20px;
          overflow: hidden;
          background: rgba(10, 11, 16, 0.8) !important;
          border: 1px solid rgba(255, 217, 81, 0.1);
        }

        .leaderboard-header {
          padding: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(255, 255, 255, 0.02);
        }

        .leaderboard-title {
          font-size: 20px;
          margin: 0;
          color: #fff;
          font-weight: 700;
        }

        .user-rank-status {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          background: rgba(255, 217, 81, 0.1);
          padding: 6px 14px;
          border-radius: 20px;
          border: 1px solid rgba(255, 217, 81, 0.2);
        }

        .rank-value {
          color: #FFD951;
          font-weight: 800;
        }

        .leaderboard-table-wrap {
          max-height: 500px;
          overflow-y: auto;
        }

        .leaderboard-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
        }

        .leaderboard-table th {
          position: sticky;
          top: 0;
          z-index: 10;
          background: rgba(15, 16, 22, 0.95);
          padding: 16px 20px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: rgba(255, 255, 255, 0.4);
          font-weight: 700;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .leaderboard-row {
          transition: all 0.2s ease;
        }

        .leaderboard-row:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .leaderboard-row td {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          vertical-align: middle;
        }

        .is-me {
          background: rgba(255, 217, 81, 0.05) !important;
        }

        .is-me td {
          border-bottom: 1px solid rgba(255, 217, 81, 0.1);
        }

        .rank-container {
          font-weight: 800;
          font-size: 16px;
          color: rgba(255, 255, 255, 0.4);
        }

        .top-tier .rank-container {
          font-size: 24px;
        }

        .tier-1 { background: linear-gradient(90deg, rgba(255, 217, 81, 0.08) 0%, transparent 100%) !important; }
        .tier-2 { background: linear-gradient(90deg, rgba(255, 255, 255, 0.04) 0%, transparent 100%) !important; }
        .tier-3 { background: linear-gradient(90deg, rgba(205, 127, 50, 0.04) 0%, transparent 100%) !important; }

        .user-info-cell {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .user-main {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .user-name {
          font-weight: 600;
          color: #fff;
          font-size: 15px;
        }

        .me-badge {
          font-size: 9px;
          background: #FFD951;
          color: #000;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 8px;
          font-weight: 900;
          letter-spacing: 0.5px;
        }

        .user-tag {
          font-size: 10px;
          color: #FFD951;
          background: rgba(255, 217, 81, 0.1);
          padding: 2px 8px;
          border-radius: 4px;
          border: 1px solid rgba(255, 217, 81, 0.2);
        }

        .user-sub {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.5);
        }

        .rank-icon { margin-right: 2px; }
        .rank-tier { font-weight: 600; }

        .quest-count {
          font-weight: 700;
          color: #fff;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 14px;
        }

        .xp-value {
          font-weight: 800;
          color: #fff;
          font-size: 16px;
        }

        .xp-label {
          font-size: 10px;
          color: #FFD951;
          margin-left: 4px;
          font-weight: 700;
        }

        .text-center { text-align: center; }
        .text-right { text-align: right; }

        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.2);
        }
      `}</style>
    </div>
  );
};

export default Leaderboard;
