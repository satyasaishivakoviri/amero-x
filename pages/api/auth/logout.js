import { serialize } from "cookie";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Clear the cookie by setting maxAge to 0
  const cookie = serialize("questboard_auth", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/",
    sameSite: "lax",
  });

  res.setHeader("Set-Cookie", cookie);

  return res.status(200).json({ message: "Successfully logged out" });
}
