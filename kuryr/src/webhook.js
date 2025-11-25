const crypto = require('crypto');
const { SHARED_SECRET } = require('../conf/config');

function generateEventId() {
    return crypto.randomBytes(8).toString('hex');
}

function sendWebhook(url, payload) {
    const body = JSON.stringify(payload);

    const signature = crypto
        .createHmac('sha256', SHARED_SECRET)
        .update(body, 'utf8')
        .digest('hex');

    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Signature': signature
        },
        body
    })
        .then(res => {
            if (!res.ok) {
                console.error(`❌ Kurýr: restaurace odmítla webhook (status ${res.status})`);
                throw new Error("Webhook rejected");
            }
            console.log(`✔️ Kurýr: restaurace přijala webhook`);
        })
        .catch(err => console.error("❌ Chyba webhooku:", err.message));
}

module.exports = { sendWebhook, generateEventId };
