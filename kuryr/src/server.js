const express = require('express');
const { processOrder } = require('./order');

const app = express();
app.use(express.json());

app.post('/order', (req, res) => {
    const order = req.body;
    console.log(`Přijata objednávka ${order.id}`);

    res.sendStatus(202);
    processOrder(order);
});

app.listen(3000, () => {
    console.log('Courier runs on http://localhost:3000');
});
