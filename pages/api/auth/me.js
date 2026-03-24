import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_super_secret_jwt_key_amerox";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { questboard_auth } = req.cookies;

  if (!questboard_auth) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const ADMIN_EMAILS = ["ameroxsocials@gmail.com", "admin@amerox.io", "saitrishank@amerox.io"];

  try {
    const decoded = jwt.verify(questboard_auth, JWT_SECRET);
    const userWithRole = {
      ...decoded,
      isAdmin: ADMIN_EMAILS.includes(decoded.email?.toLowerCase())
    };
    return res.status(200).json({ user: userWithRole });
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
