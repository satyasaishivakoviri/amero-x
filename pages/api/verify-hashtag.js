import { TwitterApi } from 'twitter-api-v2';
import { parse } from 'cookie';

// XP formula constants
const XP_BASE = 10;
const XP_PER_LIKE = 2;
const XP_PER_RETWEET = 5;
const XP_PER_REPLY = 7;
const XP_PER_100_VIEWS = 1;
const XP_PER_BOOKMARK = 3;
const VIRAL_MULTIPLIER = 2;
const VIRAL_LIKES_THRESHOLD = 100;
const VIRAL_RETWEETS_THRESHOLD = 50;

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method Not Allowed' });
    }

    const { hashtag } = req.body;

    if (!hashtag) {
        return res.status(400).json({ success: false, error: 'Hashtag or keyword is required' });
    }

    // Read the access token from the secure cookie set during OAuth
    const cookies = parse(req.headers.cookie || '');
    const accessToken = cookies.twitter_access_token;
    const userId = cookies.twitter_user_id;
    const username = cookies.twitter_username;

    if (!accessToken || !userId) {
        return res.status(401).json({ 
            success: false, 
            error: 'Not authenticated with Twitter. Please reconnect your X account.' 
        });
    }

    const cleanKeyword = hashtag.trim();
    console.log(`[verify-hashtag] Checking tweets from user ${userId} (@${username}) for keyword: ${cleanKeyword}`);

    try {
        const client = new TwitterApi(accessToken);

        // Search recent tweets by this user containing the keyword
        // Query: from:username keyword — searches within the last 7 days
        const query = `from:${username} ${cleanKeyword} -is:retweet`;
        
        const searchResults = await client.v2.search(query, {
            max_results: 10,
            'tweet.fields': ['public_metrics', 'created_at', 'text', 'author_id'],
        });

        const tweets = searchResults.data?.data || [];

        if (tweets.length === 0) {
            return res.status(200).json({
                success: false,
                error: `❌ No tweet found from @${username} containing "${cleanKeyword}" in the last 7 days. Please post a tweet with this keyword and try again.`
            });
        }

        // Use the best-performing tweet (highest likes)
        const bestTweet = tweets.reduce((best, t) => {
            const score = (t.public_metrics?.like_count || 0) + (t.public_metrics?.retweet_count || 0);
            const bestScore = (best.public_metrics?.like_count || 0) + (best.public_metrics?.retweet_count || 0);
            return score > bestScore ? t : best;
        }, tweets[0]);

        const metrics = bestTweet.public_metrics || {};
        const engagement = {
            views: metrics.impression_count || 0,
            likes: metrics.like_count || 0,
            retweets: metrics.retweet_count || 0,
            replies: metrics.reply_count || 0,
            bookmarks: metrics.bookmark_count || 0,
        };

        // Calculate XP
        let xpAwarded = XP_BASE
            + (engagement.likes * XP_PER_LIKE)
            + (engagement.retweets * XP_PER_RETWEET)
            + (engagement.replies * XP_PER_REPLY)
            + (Math.floor(engagement.views / 100) * XP_PER_100_VIEWS)
            + (engagement.bookmarks * XP_PER_BOOKMARK);

        const isViral = engagement.likes >= VIRAL_LIKES_THRESHOLD || engagement.retweets >= VIRAL_RETWEETS_THRESHOLD;
        if (isViral) xpAwarded *= VIRAL_MULTIPLIER;
        xpAwarded = Math.round(xpAwarded);

        return res.status(200).json({
            success: true,
            message: `✅ Tweet verified! Found your post about "${cleanKeyword}".`,
            hashtagVerified: cleanKeyword,
            tweetText: bestTweet.text,
            tweetId: bestTweet.id,
            engagement,
            xpAwarded,
            isViral,
        });

    } catch (error) {
        console.error('[verify-hashtag] Twitter API Error:', error);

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
            error: 'Could not verify tweet. Please try again.' 
        });
    }
}
