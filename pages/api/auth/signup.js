
import jwt from "jsonwebtoken";
import { serialize } from "cookie";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_super_secret_jwt_key_amerox";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  // --- TEMPORARY BYPASS (same as login) ---
  const userId = "user_" + Date.now();
  const userDoc = {
    email: email,
    name: email.split("@")[0],
    walletAddress: "",
  };
  // --- END TEMPORARY BYPASS ---

  // Generate JWT Token
  const token = jwt.sign(
    {
      userId: userId,
      email: userDoc.email,
      name: userDoc.name,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  // Set secure HTTP-only cookie
  const cookie = serialize("questboard_auth", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
    sameSite: "lax",
  });

  res.setHeader("Set-Cookie", cookie);

  return res.status(201).json({
    message: "Account created successfully",
    token,
    user: {
      email: userDoc.email,
      name: email.split("@")[0],
      walletAddress: "",
    },
  });
}
