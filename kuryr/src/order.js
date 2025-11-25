const { sendWebhook, generateEventId } = require('./webhook');

function processOrder(order) {
    setTimeout(() => {
        console.log(`${order.id}: Restaurace připravuje`);

        sendWebhook(order.callbackUrl, {
            id: order.id,
            status: "Restaurace připravuje",
            event_id: generateEventId()
        }).then(() => {

            setTimeout(() => {
                console.log(`${order.id}: Rozváží se`);

                sendWebhook(order.callbackUrl, {
                    id: order.id,
                    status: "Rozváží se",
                    event_id: generateEventId()
                }).then(() => {

                    setTimeout(() => {
                        console.log(`${order.id}: Doručeno`);

                        sendWebhook(order.callbackUrl, {
                            id: order.id,
                            status: "Doručeno",
                            event_id: generateEventId()
                        });

                    }, 5000);

                });

            }, 5000);

        });
    }, 5000);
}

module.exports = { processOrder };
