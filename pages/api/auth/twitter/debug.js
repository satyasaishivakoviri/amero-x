import crypto from 'crypto';

export default async function handler(req, res) {
    const clientId = process.env.TWITTER_CLIENT_ID;
    const clientSecret = process.env.TWITTER_CLIENT_SECRET;
    
    const host = req.headers.host || 'localhost:3000';
    const baseUrl = host.includes('localhost') ? `http://${host}` : 'https://amerox-airdrop.vercel.app';
    const redirectUri = `${baseUrl}/api/auth/twitter/callback`;
    
    // Generate PKCE values
    const state = crypto.randomBytes(16).toString('hex');
    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');
    
    // Build test URLs with different configs
    const testUrls = {
        minimal: `https://x.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=users.read&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`,
        withTweetRead: `https://x.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent('users.read tweet.read')}&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`,
        twitterDomain: `https://twitter.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=users.read&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`,
        withOfflineAccess: `https://x.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent('users.read tweet.read offline.access')}&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`,
        plain: `https://x.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent('users.read tweet.read')}&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=plain`,
    };

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Twitter OAuth Test Suite</title>
        <style>
            body { font-family: system-ui; background: #0f0f23; color: #e0e0e0; padding: 30px; margin: 0; }
            .container { max-width: 900px; margin: 0 auto; }
            h1 { color: #d4af37; font-size: 24px; }
            h2 { color: #d4af37; font-size: 18px; margin-top: 30px; }
            .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; margin: 15px 0; }
            .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
            .info-label { color: #888; font-size: 13px; }
            .info-value { font-family: monospace; font-size: 13px; color: #4fc3f7; word-break: break-all; max-width: 60%; text-align: right; }
            .test-btn { display: block; width: 100%; padding: 14px; border-radius: 10px; text-decoration: none; text-align: center; font-weight: bold; font-size: 14px; margin: 8px 0; transition: all 0.2s; border: none; cursor: pointer; }
            .test-btn:hover { transform: translateY(-2px); filter: brightness(1.2); }
            .btn-primary { background: #d4af37; color: #000; }
            .btn-secondary { background: rgba(29, 161, 242, 0.15); color: #1da1f2; border: 1px solid rgba(29, 161, 242, 0.3); }
            .btn-tertiary { background: rgba(46, 204, 113, 0.15); color: #2ecc71; border: 1px solid rgba(46, 204, 113, 0.3); }
            .alert { background: rgba(255, 152, 0, 0.1); border: 1px solid rgba(255, 152, 0, 0.3); border-radius: 10px; padding: 15px; margin: 20px 0; color: #ff9800; }
            .alert-red { background: rgba(244, 67, 54, 0.1); border-color: rgba(244, 67, 54, 0.3); color: #f44336; }
            .step { padding: 12px 15px; margin: 5px 0; background: rgba(0,0,0,0.3); border-radius: 8px; border-left: 3px solid #d4af37; }
            code { background: rgba(212,175,55,0.1); padding: 2px 6px; border-radius: 4px; color: #d4af37; font-size: 12px; }
            .copy-btn { background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: #d4af37; padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 11px; margin-left: 8px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔧 Twitter OAuth Test Suite</h1>
            
            <div class="card">
                <h2 style="margin-top:0;">📋 Current Configuration</h2>
                <div class="info-row">
                    <span class="info-label">Client ID</span>
                    <span class="info-value">${clientId || '❌ MISSING'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Client Secret</span>
                    <span class="info-value">${clientSecret ? '✅ Present' : '❌ MISSING'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Host</span>
                    <span class="info-value">${host}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Redirect URI</span>
                    <span class="info-value" style="color: #ff9800">${redirectUri}
                        <button class="copy-btn" onclick="navigator.clipboard.writeText('${redirectUri}')">Copy</button>
                    </span>
                </div>
                <div class="info-row">
                    <span class="info-label">Code Challenge</span>
                    <span class="info-value">${codeChallenge.substring(0, 20)}...</span>
                </div>
            </div>

            <div class="alert">
                <strong>⚠️ Before testing:</strong> Make sure your app in the X Developer Portal has:
                <div class="step">1. <strong>"User authentication settings"</strong> → Click <strong>"Set up"</strong> (NOT just "Edit")</div>
                <div class="step">2. App permissions: <strong>Read</strong></div>
                <div class="step">3. Type of App: <strong>Native App</strong> (allows http://localhost)</div>
                <div class="step">4. Callback URI: <code>${redirectUri}</code></div>
                <div class="step">5. Website URL: <code>${baseUrl}</code></div>
                <div class="step">6. Click <strong>Save</strong></div>
            </div>

            <h2>🧪 Test 1: Minimal (users.read only)</h2>
            <a href="${testUrls.minimal}" target="_blank" class="test-btn btn-primary">Test with users.read scope only →</a>
            
            <h2>🧪 Test 2: Standard (users.read + tweet.read)</h2>
            <a href="${testUrls.withTweetRead}" target="_blank" class="test-btn btn-secondary">Test with users.read + tweet.read →</a>

            <h2>🧪 Test 3: twitter.com domain (instead of x.com)</h2>
            <a href="${testUrls.twitterDomain}" target="_blank" class="test-btn btn-secondary">Test with twitter.com domain →</a>

            <h2>🧪 Test 4: With offline.access scope</h2>
            <a href="${testUrls.withOfflineAccess}" target="_blank" class="test-btn btn-tertiary">Test with offline.access →</a>

            <h2>🧪 Test 5: Plain code challenge (no SHA256)</h2>
            <a href="${testUrls.plain}" target="_blank" class="test-btn btn-tertiary">Test with plain code_challenge_method →</a>
            
            <div class="alert alert-red" style="margin-top: 30px;">
                <strong>🔴 If ALL tests fail:</strong><br><br>
                This means the issue is on Twitter's side, not our code. Possible causes:
                <div class="step">• Your app's "User authentication settings" are NOT configured (just having API keys is not enough)</div>
                <div class="step">• Your app is NOT attached to a Project in the Developer Portal</div>
                <div class="step">• Your developer account needs approval or has restrictions</div>
                <div class="step">• The Free tier may have a temporary issue with OAuth</div>
            </div>
        </div>
    </body>
    </html>
    `;
    
    res.status(200).send(html);
}
