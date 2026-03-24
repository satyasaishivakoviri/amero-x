export default async function handler(req, res) {
  // For Vercel demo, we mostly rely on localStorage for persistence.
  // This route acts as a placeholder or can return initial seed data.
  
  if (req.method === 'GET') {
    return res.status(200).json({
      xp: 0,
      completedQuests: {},
      dailyStreak: 0,
      referralCount: 0,
      achievements: [],
      twitterHandle: "",
      customTitle: ""
    });
  }

  if (req.method === 'PATCH') {
    return res.status(200).json(req.body);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
