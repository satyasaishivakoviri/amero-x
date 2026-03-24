import React, { useState, useContext, useEffect } from "react";
import { createPortal } from "react-dom";
import { QUEST_CONTEXT } from "../context/questContext";
import { QUESTS } from "../lib/questData";

const VerifyPostModal = ({ onClose, questId }) => {
  const { twitterHandle, completeQuest, addEngageXP } = useContext(QUEST_CONTEXT);
  const [step, setStep] = useState("post"); // "post" | "checking" | "done"
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  const quest = questId ? QUESTS.find(q => q.id === questId) : null;
  const keyword = quest?.keyword || "#AMX";
  const requiredText = quest?.requiredText || "";
  const xpReward = quest?.xp || 50;

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => {
      setMounted(false);
      document.body.style.overflow = "";
    };
  }, []);

  const tweetText = requiredText ||
    `Joining the @AmeroXchain revolution! 💎 Earn XP, complete quests & be part of Web3's future. ${keyword} #AMX #Web3 #Airdrop`;
  const tweetIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;

  const handleOpenTweet = () => {
    window.open(tweetIntentUrl, "_blank");
  };

  // Call real Twitter API to check recent tweets — no auto-complete
  const handleVerify = async () => {
    setError("");

    if (!twitterHandle) {
      setError("You must connect your X account first before verifying.");
      return;
    }

    setStep("checking");

    try {
      const res = await fetch("/api/verify-hashtag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hashtag: keyword }),
      });

      const data = await res.json();

      if (data.success) {
        if (addEngageXP) addEngageXP(data.xpAwarded || xpReward);
        if (questId) await completeQuest(questId);
        setStep("done");
        setTimeout(() => onClose(), 2000);
      } else {
        setStep("post");
        setError(data.error || `No tweet with "${keyword}" found on your account. Please post it first.`);
      }
    } catch (err) {
      setStep("post");
      setError("Network error. Please try again.");
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="quest-modal-overlay" onClick={onClose} style={{ zIndex: 99999 }}>
      <div className="quest-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "480px" }}>
        <div className="quest-modal-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg viewBox="0 0 24 24" fill="#1da1f2" width="20" height="20">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Verify Post on X
          </h3>
          <button className="quest-modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="quest-modal-body">
          {step === "post" && (
            <>
              {twitterHandle ? (
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginBottom: "14px" }}>
                  Verifying as: <strong style={{ color: "#1da1f2" }}>{twitterHandle}</strong>
                </p>
              ) : (
                <p style={{ color: "#ef4444", fontSize: "12px", marginBottom: "14px" }}>
                  ⚠️ Connect your X account first before verifying.
                </p>
              )}

              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginBottom: "12px" }}>
                Post the following tweet, then click <strong>Verify</strong>:
              </p>

              <div style={{
                background: "rgba(29,161,242,0.07)",
                border: "1px solid rgba(29,161,242,0.2)",
                borderRadius: "12px",
                padding: "14px",
                fontSize: "13px",
                color: "rgba(255,255,255,0.85)",
                marginBottom: "20px",
                lineHeight: "1.6"
              }}>
                {tweetText}
              </div>

              {error && (
                <p style={{ color: "#ef4444", fontSize: "12px", marginBottom: "14px", background: "rgba(239,68,68,0.08)", padding: "10px", borderRadius: "8px" }}>
                  {error}
                </p>
              )}

              <button
                className="quest-action-btn quest-btn-open"
                onClick={handleOpenTweet}
                style={{ width: "100%", justifyContent: "center", padding: "12px", marginBottom: "10px" }}
              >
                Step 1: Post this Tweet on X →
              </button>

              <button
                className="quest-action-btn"
                onClick={handleVerify}
                disabled={!twitterHandle}
                style={{
                  width: "100%",
                  justifyContent: "center",
                  padding: "12px",
                  background: !twitterHandle ? "rgba(255,255,255,0.05)" : "rgba(29,161,242,0.15)",
                  border: "1px solid rgba(29,161,242,0.3)",
                  color: !twitterHandle ? "rgba(255,255,255,0.3)" : "#1da1f2",
                  cursor: !twitterHandle ? "not-allowed" : "pointer",
                  borderRadius: "30px",
                  fontWeight: "700",
                  fontSize: "12px",
                }}
              >
                Step 2: Verify My Tweet
              </button>
            </>
          )}

          {step === "checking" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "48px", marginBottom: "14px" }}>🔍</div>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>
                Searching your recent tweets for <strong style={{ color: "#d4af37" }}>{keyword}</strong>...
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "8px" }}>
                Querying Twitter API
              </p>
            </div>
          )}

          {step === "done" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "56px", marginBottom: "14px" }}>🎉</div>
              <p style={{ color: "#4ade80", fontWeight: "700", fontSize: "16px" }}>
                Tweet verified! XP Awarded.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default VerifyPostModal;
