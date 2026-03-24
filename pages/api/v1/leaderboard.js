const MOCK_USERS = [
  { address: "0x123...456", displayName: "CryptoHawk", xp: 4500, questsCompleted: 42, customTitle: "OG" },
  { address: "0xabc...def", displayName: "AlphaHunter", xp: 3850, questsCompleted: 35, customTitle: "Hunter" },
  { address: "0x789...012", displayName: "Web3Whale", xp: 3200, questsCompleted: 28, customTitle: "" },
  { address: "0xdef...ghi", displayName: "AirdropKing", xp: 2900, questsCompleted: 24, customTitle: "Master" },
  { address: "0xjkl...mno", displayName: "ChainRunner", xp: 2100, questsCompleted: 18, customTitle: "" },
  { address: "0xpqr...stu", displayName: "DegenExplorer", xp: 1750, questsCompleted: 15, customTitle: "" },
  { address: "0xvwx...yz0", displayName: "SatoshiFan", xp: 1200, questsCompleted: 10, customTitle: "Fan" },
  { address: "0x321...654", displayName: "MetaVibe", xp: 950, questsCompleted: 8, customTitle: "" },
  { address: "0x654...321", displayName: "BlockWizard", xp: 700, questsCompleted: 5, customTitle: "" },
];

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // In production, this would fetch from a database.
  // We return the merged mock data.
  return res.status(200).json(MOCK_USERS);
}
