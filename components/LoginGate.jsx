import React, { useState } from "react";

const LoginGate = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        onLoginSuccess(data.user);
      } else {
        setErrorMsg(data.message || "Invalid credentials.");
      }
    } catch (err) {
      setErrorMsg("A server error occurred. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        padding: "40px 20px",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div
        style={{
          background: "rgba(15, 15, 15, 0.7)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(212, 175, 55, 0.2)",
          borderRadius: "15px",
          padding: "50px 40px",
          width: "100%",
          maxWidth: "450px",
          textAlign: "center",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5), inset 0 0 20px rgba(212, 175, 55, 0.05)",
        }}
        className="animate-fade-in-up"
      >
        <img
          src="/ameroxnewlogo.png"
          alt="AMERO X"
          style={{ height: "60px", marginBottom: "20px" }}
        />
        <h2 style={{ color: "#fff", fontSize: "24px", marginBottom: "10px", fontWeight: "700" }}>
          Questboard Access
        </h2>
        <p style={{ color: "#aaa", fontSize: "14px", marginBottom: "30px" }}>
          Please enter the credentials you created during the Airdrop Claim.
        </p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {errorMsg && (
            <div style={{ color: "#ff4d4d", fontSize: "13px", padding: "10px", background: "rgba(255, 77, 77, 0.1)", borderRadius: "8px", border: "1px solid rgba(255, 77, 77, 0.3)" }}>
              {errorMsg}
            </div>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "14px 20px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(0,0,0,0.4)",
              color: "#fff",
              fontSize: "15px",
              outline: "none",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid rgba(212, 175, 55, 0.5)")}
            onBlur={(e) => (e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)")}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "14px 20px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(0,0,0,0.4)",
              color: "#fff",
              fontSize: "15px",
              outline: "none",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid rgba(212, 175, 55, 0.5)")}
            onBlur={(e) => (e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)")}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "15px",
              marginTop: "10px",
              borderRadius: "30px",
              border: "none",
              background: "linear-gradient(135deg, #d4af37 0%, #f0d060 50%, #d4af37 100%)",
              color: "#000",
              fontSize: "15px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
              transition: "all 0.3s ease",
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(212, 175, 55, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(212, 175, 55, 0.3)";
              }
            }}
          >
            {loading ? "Authenticating..." : "Access Questboard"}
          </button>
        </form>

        <p style={{ color: "#666", fontSize: "12px", marginTop: "20px", lineHeight: "1.4" }}>
          By logging in, you agree to our Terms of Service and Privacy Policy. Secure access provided by Amero X.
        </p>
      </div>
    </div>
  );
};

export default LoginGate;
