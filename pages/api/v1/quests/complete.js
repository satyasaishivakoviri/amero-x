export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { questId, score } = req.body;

  // In a real app, we would verify the quest here.
  // For this demo, we just acknowledge the completion.
  
  return res.status(200).json({
    message: "Quest completion acknowledged",
    questId,
    timestamp: new Date().toISOString()
  });
}
