import jwt from "jsonwebtoken";
import { serialize } from "cookie";
import fs from "fs";
import path from "path";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_super_secret_jwt_key_amerox";
const USER_FILE = path.join(process.cwd(), "data", "users.json");

const getUsers = () => {
  if (!fs.existsSync(USER_FILE)) {
    const dir = path.dirname(USER_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(USER_FILE, JSON.stringify([]));
    return [];
  }
  return JSON.parse(fs.readFileSync(USER_FILE, "utf8"));
};

const saveUsers = (users) => {
  fs.writeFileSync(USER_FILE, JSON.stringify(users, null, 2));
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { uid, email, name, photoURL } = req.body;

  if (!uid || !email) {
    return res.status(400).json({ message: "Missing required Firebase parameters." });
  }

  try {
    const users = getUsers();
    let user = users.find(u => u.email === email || u.id === uid);

    if (!user) {
      user = {
        id: uid,
        email: email,
        name: name || email.split("@")[0],
        photoURL: photoURL || "",
        walletAddress: "",
        twitterHandle: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      users.push(user);
      saveUsers(users);
    }

    const token = jwt.sign(
      {
        userId: user.id || uid,
        email: user.email,
        name: user.name,
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const cookie = serialize("questboard_auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
      sameSite: "lax",
    });

    res.setHeader("Set-Cookie", cookie);

    return res.status(200).json({
      message: "Synced effectively",
      token,
      user
    });
  } catch (error) {
    console.error("Firebase Sync Error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
