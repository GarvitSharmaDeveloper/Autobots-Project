const fs = require('fs');
const jwt = require('jsonwebtoken');
const https = require('https');

// Configuration
const CREDENTIALS_FILE = 'credentials.json';

function getSkyflowToken() {
    if (!fs.existsSync(CREDENTIALS_FILE)) {
        console.error(`\n❌ Error: '${CREDENTIALS_FILE}' not found.`);
        console.error("   Please download it from Skyflow Studio -> Settings -> Service Accounts.");
        return;
    }

    const creds = JSON.parse(fs.readFileSync(CREDENTIALS_FILE, 'utf8'));
    
    // Extract details from credentials.json
    // The structure usually contains clientID, privateKey (or private_key), keyID, tokenURI
    const clientID = creds.clientID || creds.client_id;
    const keyID = creds.keyID || creds.key_id;
    const tokenURI = creds.tokenURI || creds.token_uri;
    const privateKey = creds.privateKey || creds.private_key;

    if (!clientID || !tokenURI || !privateKey) {
        console.error("❌ Invalid credentials.json format. Missing clientID, tokenURI, or privateKey.");
        return;
    }

    // Generate Signed JWT
    const signedJWT = jwt.sign(
        {
            iss: clientID,
            key_id: keyID,
            sub: clientID,
            aud: tokenURI
        },
        privateKey,
        {
            algorithm: 'RS256',
            expiresIn: '60m'
        }
    );

    // Request Body
    const body = JSON.stringify({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: signedJWT
    });

    // Make HTTP Request
    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    };

    console.log("🔄 Requesting Bearer Token from Skyflow...");

    const req = https.request(tokenURI, requestOptions, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            if (res.statusCode === 200) {
                const responseBody = JSON.parse(data);
                console.log("\n✅ SUCCESS! Here is your Bearer Token:\n");
                console.log(`Bearer ${responseBody.accessToken}`);
                console.log("\n👉 Copy the line above (starting with 'Bearer') and paste it into your .env file as SKYFLOW_BEARER_TOKEN");
            } else {
                console.error(`\n❌ Failed to get token. Status: ${res.statusCode}`);
                console.error(data);
            }
        });
    });

    req.on('error', (error) => {
        console.error("❌ Request Error:", error);
    });

    req.write(body);
    req.end();
}

getSkyflowToken();