const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { handleWebhook } = require('./webhook');
const { orders } = require('./storage');

const app = express();

app.use(bodyParser.json({
    verify: (req, res, buf) => {
        req.rawBody = buf.toString('utf8');
    }
}));

app.post('/update', handleWebhook);
app.get('/orders', (req, res) => res.json(orders));

app.use(express.static(path.join(__dirname, '../public')));

app.listen(3001, () => {
    console.log('Restaurant runs on http://localhost:3001');
});
