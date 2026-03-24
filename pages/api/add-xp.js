import { db } from "../../lib/firebase";
import { doc, getDoc, setDoc, updateDoc, increment, serverTimestamp } from "firebase/firestore";

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const { user, xp } = req.body;

        if (!user || !xp) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        try {
            const userRef = doc(db, "users", user.toLowerCase());
            const userSnap = await getDoc(userRef);

            if (userSnap.exists()) {
                await updateDoc(userRef, {
                    xp: increment(xp),
                    lastUpdated: serverTimestamp()
                });
            } else {
                await setDoc(userRef, {
                    address: user.toLowerCase(),
                    xp: xp,
                    createdAt: serverTimestamp(),
                    lastUpdated: serverTimestamp()
                });
            }

            return res.status(200).json({ success: true, message: "XP added successfully" });
        } catch (error) {
            console.error("Error adding XP:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
