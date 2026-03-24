import React, { useState, useContext } from "react";
import { QUEST_CONTEXT } from "../context/questContext";
import { PLATFORM_ICONS } from "../lib/questData";
import QuizModal from "./QuizModal";
import VerifyFollowModal from "./VerifyFollowModal";
import VerifyPostModal from "./VerifyPostModal";

const QuestCard = ({ quest, onVerifyClick }) => {
  const { getQuestStatus, completeQuest, submitCreativeQuest, questLoading } =
    useContext(QUEST_CONTEXT);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);
  const [showVerifyFollow, setShowVerifyFollow] = useState(false);
  const [showVerifyPost, setShowVerifyPost] = useState(false);
  const [submissionUrl, setSubmissionUrl] = useState("");

  const status = getQuestStatus(quest);
  const platform = PLATFORM_ICONS[quest.platform] || PLATFORM_ICONS.amerox;

  const frequencyLabel = {
    once: "Once",
    daily: "Daily",
    weekly: "Weekly",
  };

  const frequencyColor = {
    once: "#d4af37",
    daily: "#4ade80",
    weekly: "#60a5fa",
  };

  // Handle quest action
  const handleAction = async () => {
    if (status === "locked" || status === "completed" || status === "cooldown") return;

    if (quest.verification === "quiz") {
      setShowQuiz(true);
      return;
    }

    if (quest.verification === "submission") {
      setShowSubmit(true);
      return;
    }
    
    // New Hashtag / Post Engagement verifier routing
    if (quest.verification === "hashtag") {
      setShowVerifyPost(true);
      return;
    }
    
    if (quest.verification === "follow") {
      setShowVerifyFollow(true);
      return;
    }

    // For visit/social quests — open URL and mark complete
    if (quest.actionUrl) {
      if (quest.actionUrl.startsWith("/")) {
        window.open(quest.actionUrl, "_self");
      } else {
        window.open(quest.actionUrl, "_blank");
      }
    }
    await completeQuest(quest.id);
  };

  // Handle successful quiz completion
  const handleQuizComplete = async (score) => {
      await completeQuest(quest.id, score);
  };

  // Handle creative submission
  const handleSubmission = async () => {
    const success = await submitCreativeQuest(quest.id, submissionUrl);
    if (success) {
      setShowSubmit(false);
      setSubmissionUrl("");
    }
  };

  const statusConfig = {
    open: { label: "Start", className: "quest-btn-open" },
    completed: { label: "✓ Done", className: "quest-btn-completed" },
    locked: { label: "🔒 Locked", className: "quest-btn-locked" },
    cooldown: { label: "⏳ Cooldown", className: "quest-btn-cooldown" },
    in_review: { label: "📝 In Review", className: "quest-btn-review" },
  };

  const currentStatus = status;

  const btnConfig = statusConfig[currentStatus] || statusConfig.open;

  return (
    <>
      <div className={`quest-card quest-card-${status}`}>
        {/* Platform icon */}
        <div className="quest-card-icon" style={{ backgroundColor: platform.bg + "22", color: platform.bg }}>
          <span style={{ fontSize: "20px" }}>{platform.icon}</span>
        </div>

        {/* Content */}
        <div className="quest-card-content">
          <div className="quest-card-header-inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <h4 className="quest-card-title">{quest.title}</h4>
            <div className="quest-card-badges">
              <span className="quest-freq-badge">
                {frequencyLabel[quest.frequency]}
              </span>
              {quest.xp > 0 && (
                <span className="quest-xp-badge">+{quest.xp} XP</span>
              )}
            </div>
          </div>
          <p className="quest-card-desc">{quest.description}</p>
        </div>

        {/* Action */}
        <button
          className={`quest-action-btn ${btnConfig.className}`}
          onClick={handleAction}
          disabled={status === "locked" || status === "completed" || status === "cooldown" || questLoading}
        >
          {questLoading ? "..." : btnConfig.label}
        </button>
      </div>

      {/* Enhanced Quiz Modal */}
      <QuizModal 
        quest={quest}
        isOpen={showQuiz}
        onClose={() => setShowQuiz(false)}
        onComplete={handleQuizComplete}
        loading={questLoading}
      />

      {/* Verification Modals */}
      {showVerifyFollow && (
        <VerifyFollowModal
          onClose={() => setShowVerifyFollow(false)}
          questId={quest.id}
          targetHandle={quest.targetHandle}
        />
      )}

      {showVerifyPost && (
        <VerifyPostModal
          onClose={() => setShowVerifyPost(false)}
          questId={quest.id}
        />
      )}

      {/* Submission Modal */}
      {showSubmit && (
        <div className="quest-modal-overlay" onClick={() => setShowSubmit(false)}>
          <div className="quest-modal" onClick={(e) => e.stopPropagation()}>
            <div className="quest-modal-header">
              <h3>{quest.title}</h3>
              <button className="quest-modal-close" onClick={() => setShowSubmit(false)}>✕</button>
            </div>
            <div className="quest-modal-body">
              <p className="quest-card-desc" style={{ marginBottom: "15px" }}>
                {quest.description}
              </p>
              <input
                type="url"
                className="quest-submit-input"
                placeholder="Paste your submission URL here..."
                value={submissionUrl}
                onChange={(e) => setSubmissionUrl(e.target.value)}
              />
            </div>
            <div className="quest-modal-footer">
              <button
                className="quest-action-btn quest-btn-open"
                onClick={handleSubmission}
                disabled={!submissionUrl || questLoading}
              >
                Submit for Review
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuestCard;

