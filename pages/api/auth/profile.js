import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_super_secret_jwt_key_amerox";

export default async function handler(req, res) {
  // Only allow PUT for profile updates
  if (req.method !== "PUT") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { questboard_auth } = req.cookies;

  // 1. Authentication Check
  if (!questboard_auth) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    // 2. Verify Token
    const decoded = jwt.verify(questboard_auth, JWT_SECRET);
    
    // 3. Update logic (Simulated for Now)
    // In a real environment, we would update Firestore/MongoDB here.
    // For Vercel/Bypass mode, we return success so the frontend updates its local state.
    const { twitterHandle, walletAddress } = req.body;

    return res.status(200).json({ 
      message: "Profile updated successfully",
      user: {
        ...decoded,
        twitterHandle: twitterHandle !== undefined ? twitterHandle : decoded.twitterHandle,
        walletAddress: walletAddress !== undefined ? walletAddress : decoded.walletAddress
      }
    });

  } catch (err) {
    console.error("Profile Update Error:", err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
