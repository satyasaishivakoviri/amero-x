import { TwitterApi } from 'twitter-api-v2';
import { parse, serialize } from 'cookie';

export default async function handler(req, res) {
    const { code, state, error } = req.query;

    const host = req.headers.host || 'localhost:3000';
    const isLocal = host.includes('localhost') || host.includes('127.0.0.1');
    const baseUrl = process.env.NEXTAUTH_URL || (isLocal ? `http://${host}` : `https://${host}`);

    const redirectToError = (msg) => {
        return res.redirect(`${baseUrl}/questboard?twitter_error=${encodeURIComponent(msg)}`);
    };

    if (error) return redirectToError(error);

    const cookies = parse(req.headers.cookie || '');
    const savedState = cookies.oauth_state;
    const codeVerifier = cookies.oauth_code_verifier;

    if (!state || !savedState || state !== savedState || !codeVerifier) {
        return redirectToError("Session expired. Please try connecting again.");
    }

    const clientId = process.env.TWITTER_CLIENT_ID;
    const clientSecret = process.env.TWITTER_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        return redirectToError("Server configuration error.");
    }

    const redirectUri = `${baseUrl}/api/auth/twitter/callback`;

    try {
        const client = new TwitterApi({ clientId, clientSecret });

        const { client: loggedClient, accessToken } = await client.loginWithOAuth2({
            code,
            codeVerifier,
            redirectUri
        });

        // Fetch user profile
        const { data: userdata } = await loggedClient.v2.me({ 'user.fields': ['id', 'username', 'name'] });
        const handle = `@${userdata.username}`;
        const userId = userdata.id;

        // Store access token in secure cookies for verification API calls
        const cookieOpts = {
            httpOnly: true,
            secure: false, // false for localhost http
            path: '/',
            maxAge: 60 * 60 * 4, // 4 hours
            sameSite: 'lax'
        };

        res.setHeader('Set-Cookie', [
            serialize('twitter_access_token', accessToken, cookieOpts),
            serialize('twitter_user_id', userId, cookieOpts),
            serialize('twitter_username', userdata.username, { ...cookieOpts, httpOnly: false }),
        ]);

        // Redirect back to questboard with the handle in URL
        return res.redirect(`${baseUrl}/questboard?twitter_handle=${encodeURIComponent(handle)}`);

    } catch (e) {
        console.error('OAuth Callback Error:', e);
        const msg = e?.data?.error_description || "Authentication failed. Please try again.";
        return redirectToError(msg);
    }
}
