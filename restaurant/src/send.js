const id = "obj-" + Math.floor(Math.random() * 100000);

fetch('http://localhost:3000/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        id,
        callbackUrl: 'http://localhost:3001/update'
    })
})
    .then(res => console.log("Courier response:", res.status));
