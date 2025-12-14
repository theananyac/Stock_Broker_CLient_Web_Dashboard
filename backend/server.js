const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8000 });
const STOCKS = ["GOOG", "TSLA", "AMZN", "META", "NVDA"];
let prices = {};
STOCKS.forEach(s => prices[s] = Math.random() * 2000);

wss.on('connection', ws => {
  console.log("Client connected");
  let subscribed = [];
  ws.on('message', message => {
    try {
      const data = JSON.parse(message);
      if (data.stocks) {
        subscribed = data.stocks;
        console.log("Subscribed stocks:", subscribed);
      }
    } catch (err) {
      console.error("Invalid message", err);
    }
  });

  const sendUpdates = () => {
    if (ws.readyState === WebSocket.OPEN && subscribed.length > 0) {
      let updates = {};
      subscribed.forEach(stock => {
        prices[stock] += (Math.random() - 0.5) * 10;
        if (prices[stock] < 0) prices[stock] = 0;
        updates[stock] = prices[stock].toFixed(2);
      });
      ws.send(JSON.stringify(updates));
    }
  };
  const interval = setInterval(sendUpdates, 1000);
  ws.on('close', () => {
    clearInterval(interval);
    console.log("Client disconnected");
  });
});

console.log("WebSocket server running on ws://localhost:8000");