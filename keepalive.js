const https = require('https');

// ================= CONFIGURATION =================
const APP_URL = 'https://jurkbot-server.onrender.com';

// Intervalle : 5 minutes (Pour empêcher Render de s'endormir)
const INTERVAL = 5 * 60 * 1000;

function ping() {
    console.log(`[${new Date().toLocaleTimeString()}] Pinging ${APP_URL} to keep it awake...`);

    https.get(APP_URL, (res) => {
        if (res.statusCode === 200) {
            console.log('✅ Bot is AWAKE.');
        } else {
            console.log(`⚠️ Bot responded with status ${res.statusCode}.`);
        }
    }).on('error', (err) => {
        console.log(`❌ Ping failed: ${err.message}`);
    });
}

// Start the cycle
setInterval(ping, INTERVAL);
console.log(`🛰️ JurkBot Keep-Alive (Ping Only) started!`);
console.log(`Target: ${APP_URL}`);
ping();
