import React, { useState, useContext, useEffect } from "react";
import { createPortal } from "react-dom";
import { QUEST_CONTEXT } from "../context/questContext";

const VerifyFollowModal = ({ onClose, questId, targetHandle }) => {
  const { twitterHandle, completeQuest } = useContext(QUEST_CONTEXT);
  const [step, setStep] = useState("follow"); // "follow" | "checking" | "done"
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  const target = (targetHandle || "AmeroXchain").replace("@", "");

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => {
      setMounted(false);
      document.body.style.overflow = "";
    };
  }, []);

  const handleOpenFollow = () => {
    window.open(`https://twitter.com/intent/follow?screen_name=${target}`, "_blank");
  };

  // Call real Twitter API to verify follow — no auto-complete
  const handleVerify = async () => {
    setError("");

    if (!twitterHandle) {
      setError("You must connect your X account first before verifying.");
      return;
    }

    setStep("checking");

    try {
      const res = await fetch("/api/verify-follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetHandle: target }),
      });

      const data = await res.json();

      if (data.success) {
        await completeQuest(questId);
        setStep("done");
        setTimeout(() => onClose(), 1800);
      } else {
        setStep("follow");
        setError(data.error || "You are not following this account yet. Please follow first.");
      }
    } catch (err) {
      setStep("follow");
      setError("Network error. Please try again.");
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="quest-modal-overlay" onClick={onClose} style={{ zIndex: 99999 }}>
      <div className="quest-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "420px" }}>
        <div className="quest-modal-header">
          <h3>Verify Follow</h3>
          <button className="quest-modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="quest-modal-body" style={{ textAlign: "center" }}>

          {step === "follow" && (
            <>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>𝕏</div>
              <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "6px", fontSize: "14px" }}>
                Follow <strong style={{ color: "#d4af37" }}>@{target}</strong> on X to complete this quest.
              </p>
              {twitterHandle ? (
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginBottom: "20px" }}>
                  Verifying as: <strong style={{ color: "#1da1f2" }}>{twitterHandle}</strong>
                </p>
              ) : (
                <p style={{ color: "#ef4444", fontSize: "12px", marginBottom: "20px" }}>
                  ⚠️ You must connect your X account first.
                </p>
              )}

              {error && (
                <p style={{ color: "#ef4444", fontSize: "12px", marginBottom: "16px", background: "rgba(239,68,68,0.08)", padding: "10px", borderRadius: "8px" }}>
                  {error}
                </p>
              )}

              <button
                className="quest-action-btn quest-btn-open"
                onClick={handleOpenFollow}
                style={{ width: "100%", justifyContent: "center", padding: "12px", marginBottom: "10px" }}
              >
                Step 1: Follow @{target} on X →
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
                Step 2: Verify I've Followed
              </button>
            </>
          )}

          {step === "checking" && (
            <>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>
                Checking your follow on X...
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "8px" }}>
                Querying Twitter API
              </p>
            </>
          )}

          {step === "done" && (
            <>
              <div style={{ fontSize: "56px", marginBottom: "16px" }}>🎉</div>
              <p style={{ color: "#4ade80", fontWeight: "700", fontSize: "16px" }}>
                Follow verified! XP Awarded.
              </p>
            </>
          )}

        </div>
      </div>
    </div>,
    document.body
  );
};

export default VerifyFollowModal;
