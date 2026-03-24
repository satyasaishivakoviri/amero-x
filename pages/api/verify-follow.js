import { TwitterApi } from 'twitter-api-v2';
import { parse } from 'cookie';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method Not Allowed' });
    }

    const { targetHandle } = req.body;

    if (!targetHandle) {
        return res.status(400).json({ success: false, error: 'Target handle is required' });
    }

    // Read the access token and user ID from the secure cookie set during OAuth
    const cookies = parse(req.headers.cookie || '');
    const accessToken = cookies.twitter_access_token;
    const userId = cookies.twitter_user_id;

    if (!accessToken || !userId) {
        return res.status(401).json({ 
            success: false, 
            error: 'Not authenticated with Twitter. Please reconnect your X account.' 
        });
    }

    const cleanTarget = targetHandle.replace('@', '').trim();

    console.log(`[verify-follow] Checking if user ${userId} follows @${cleanTarget}`);

    try {
        // Create client using the user's access token
        const client = new TwitterApi(accessToken);

        // Step 1: Look up the target account's user ID by username
        const targetUser = await client.v2.userByUsername(cleanTarget, { 'user.fields': ['id', 'username'] });
        
        if (!targetUser.data) {
            return res.status(404).json({ 
                success: false, 
                error: `X account @${cleanTarget} not found.` 
            });
        }

        const targetUserId = targetUser.data.id;
        console.log(`[verify-follow] Target @${cleanTarget} has ID: ${targetUserId}`);

        // Step 2: Check if the authenticated user is following the target
        // Twitter API v2: GET /2/users/:id/following — paginated, check first 1000
        let isFollowing = false;
        let paginationToken = undefined;

        do {
            const followingResult = await client.v2.following(userId, {
                max_results: 1000,
                pagination_token: paginationToken,
                'user.fields': ['id']
            });

            if (followingResult.data) {
                const found = followingResult.data.some(u => u.id === targetUserId);
                if (found) {
                    isFollowing = true;
                    break;
                }
            }

            paginationToken = followingResult.meta?.next_token;
        } while (paginationToken);

        if (isFollowing) {
            return res.status(200).json({
                success: true,
                message: `✅ Verified! You are following @${cleanTarget}`
            });
        } else {
            return res.status(200).json({
                success: false,
                error: `❌ You are NOT following @${cleanTarget}. Please follow first and try again.`
            });
        }

    } catch (error) {
        console.error('[verify-follow] Twitter API Error:', error);
        
        // Handle specific Twitter API errors
        if (error.code === 401 || (error.data && error.data.status === 401)) {
            return res.status(401).json({ 
                success: false, 
                error: 'Twitter session expired. Please reconnect your X account.' 
            });
        }
        if (error.code === 429 || (error.data && error.data.status === 429)) {
            return res.status(429).json({ 
                success: false, 
                error: 'Twitter API rate limit reached. Please wait a moment and try again.' 
            });
        }

        return res.status(500).json({ 
            success: false, 
            error: 'Could not verify follow status. Please try again.' 
        });
    }
}
