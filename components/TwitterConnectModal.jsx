import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const TwitterConnectModal = ({ onClose, onConnect }) => {
  const [manualHandle, setManualHandle] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState("manual"); // "manual" or "oauth"

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const handleManualConnect = () => {
    const handle = manualHandle.trim();
    if (!handle) {
      setError("Please enter your X (Twitter) handle.");
      return;
    }
    // Normalize: add @ if missing
    const normalized = handle.startsWith("@") ? handle : `@${handle}`;
    onConnect(normalized);
    onClose();
  };

  const handleOAuthConnect = () => {
    setIsConnecting(true);
    setError("");

    const width = 600;
    const height = 700;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const authWindow = window.open(
      '/api/auth/twitter/login',
      'TwitterLogin',
      `width=${width},height=${height},top=${top},left=${left},status=no,directories=no,location=no,toolbar=no,menubar=no`
    );

    if (!authWindow) {
      setError("Popup blocked by browser. Please allow popups for this site and try again.");
      setIsConnecting(false);
      return;
    }

    const messageListener = (event) => {
      if (event.data && event.data.type === 'TWITTER_AUTH_SUCCESS') {
        window.removeEventListener('message', messageListener);
        onConnect(event.data.handle);
        onClose();
      } else if (event.data && event.data.type === 'TWITTER_AUTH_ERROR') {
        window.removeEventListener('message', messageListener);
        setError(event.data.error || "Authentication failed. Please try again.");
        setIsConnecting(false);
      }
    };

    window.addEventListener('message', messageListener);

    const timer = setInterval(() => {
      if (authWindow && authWindow.closed) {
        clearInterval(timer);
        window.removeEventListener('message', messageListener);
        setIsConnecting(false);
      }
    }, 1000);
  };

  if (!mounted) return null;

  return createPortal(
    <div className="quest-modal-overlay" onClick={onClose}>
      <div className="quest-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
        <div className="quest-modal-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Connect X (Twitter)
          </h3>
          <button className="quest-modal-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="quest-modal-body" style={{ padding: "20px" }}>
          <svg style={{ width: "50px", height: "50px", margin: "0 auto 15px auto", display: "block", color: "#1da1f2" }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <p className="quest-card-desc" style={{ marginBottom: "20px", textAlign: "center" }}>
            Securely link your X (Twitter) account to start verifying posts and earning engagement XP.
          </p>
          
          {error && (
            <div style={{ color: "#ef4444", fontSize: "13px", marginBottom: "15px", background: "rgba(239, 68, 68, 0.1)", padding: "10px", borderRadius: "8px", textAlign: "center" }}>
              {error}
            </div>
          )}

          {/* Manual Entry */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
              Enter your X handle
            </label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                value={manualHandle}
                onChange={(e) => setManualHandle(e.target.value)}
                placeholder="@yourhandle"
                onKeyDown={(e) => e.key === "Enter" && handleManualConnect()}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  borderRadius: "10px",
                  border: "1px solid rgba(212, 175, 55, 0.3)",
                  background: "rgba(0,0,0,0.3)",
                  color: "#fff",
                  fontSize: "15px",
                  outline: "none",
                  transition: "border-color 0.3s ease"
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(212, 175, 55, 0.6)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(212, 175, 55, 0.3)"}
              />
            </div>
          </div>
        </div>
        
        <div className="quest-modal-footer" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <button
            type="button"
            className="quest-action-btn quest-btn-open"
            onClick={handleManualConnect}
            style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: "16px" }}
          >
            Connect Account
          </button>
          
          <div style={{ textAlign: "center", position: "relative", margin: "5px 0" }}>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", background: "inherit", padding: "0 10px", position: "relative", zIndex: 1 }}>or</span>
            <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "1px", background: "rgba(255,255,255,0.06)" }}></div>
          </div>
          
          <button
            type="button"
            onClick={handleOAuthConnect}
            disabled={isConnecting}
            style={{
              width: "100%", padding: "10px", borderRadius: "10px",
              background: "rgba(29, 161, 242, 0.08)", border: "1px solid rgba(29, 161, 242, 0.2)",
              color: "#1da1f2", cursor: "pointer", fontSize: "13px",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = "rgba(29, 161, 242, 0.15)"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "rgba(29, 161, 242, 0.08)"; }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            {isConnecting ? "Connecting..." : "Auto-connect via X OAuth"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TwitterConnectModal;
