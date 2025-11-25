const crypto = require('crypto');
const { SHARED_SECRET } = require('../conf/config');
const { orders, processedEvents } = require('./storage');

function handleWebhook(req, res) {
    const sigHeader = (req.get('X-Signature') || '').trim();

    const expected = crypto
        .createHmac('sha256', SHARED_SECRET)
        .update(req.rawBody, 'utf8')
        .digest('hex');

    if (sigHeader !== expected) {
        console.log("❌ Neplatný podpis webhooku! Aktualizace ignorována.");
        return res.sendStatus(401);
    }

    const { id, status, event_id } = req.body;

    if (processedEvents.has(event_id)) {
        console.log(`⚠️ Duplicitní událost event_id=${event_id} → ignorována`);
        return res.sendStatus(200);
    }

    processedEvents.add(event_id);

    console.log("✔️ Platný podpis webhooku.");
    console.log(`Webhook přijat: ${id} → ${status} (event_id=${event_id})`);

    orders[id] = status;
    res.sendStatus(200);
}

module.exports = { handleWebhook };
