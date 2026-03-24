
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

    // --- TEMPORARY BYPASS START ---
    // The user requested to skip Firebase validation for now due to permission errors.
    // Any email and password will be accepted here. You can restore the strict Firebase 
    // verification logic here later when security rules or Admin SDK is set up.
    
    const userId = "temp_user_" + Date.now();
    const userDoc = {
      email: email,
      name: email.split("@")[0], // Just a placeholder name
      walletAddress: "",
    };
    // --- TEMPORARY BYPASS END ---

    // 3. Generate JWT Token
    const token = jwt.sign(
      {
        userId: userId,
        email: userDoc.email,
        name: userDoc.name,
      },
      JWT_SECRET,
      { expiresIn: "7d" } // Token valid for 7 days
    );

    // 4. Set secure HTTP-only cookie
    const cookie = serialize("questboard_auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
      sameSite: "lax",
    });

    res.setHeader("Set-Cookie", cookie);

    // 5. Send success response with minimal user data
    return res.status(201).json({
    message: "Account created successfully",
    token,
    user: {
      email: userDoc.email,
      name: userDoc.name,
      walletAddress: "",
    },
  });
}
