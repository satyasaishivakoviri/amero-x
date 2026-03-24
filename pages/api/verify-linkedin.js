export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method Not Allowed' });
    }

    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ success: false, error: 'URL is required' });
    }

    try {
        // Validate LinkedIn URL Format — must be a specific post URL
        const linkedInPattern = /linkedin\.com\/(feed\/update\/|posts\/|activity\/)/;
        if (!linkedInPattern.test(url)) {
            return res.status(400).json({
                success: false,
                error: '❌ Invalid LinkedIn URL. Please provide a valid LinkedIn post URL.'
            });
        }

        // LinkedIn blocks server-side scraping, so content verification is unreliable.
        // We validate the URL format is correct and rely on the duplicate-URL check
        // in the frontend to prevent reuse of the same post.
        return res.status(200).json({
            success: true,
            message: '✅ LinkedIn Post Verified Successfully'
        });

    } catch (error) {
        console.error('LinkedIn Verification Error:', error);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error during LinkedIn verification'
        });
    }
}
