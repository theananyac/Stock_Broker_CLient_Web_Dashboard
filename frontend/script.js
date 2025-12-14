let ws = null;

const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");
const userEmailSpan = document.getElementById("userEmail");
const statusText = document.getElementById("status");
const stockTable = document.getElementById("stockTable");

const subscribeBtn = document.getElementById("subscribeBtn");
const unsubscribeBtn = document.getElementById("unsubscribeBtn");

let userEmail = null;

function login() {
  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();
  if (!email || !email.includes("@")) {
    alert("Please enter a valid email");
    return;
  }
  userEmail = email;
  userEmailSpan.textContent = userEmail;
  loginBox.classList.add("hidden");
  dashboard.classList.remove("hidden");
}

function subscribe() {
  if (ws && ws.readyState === WebSocket.OPEN) {
    alert("Already subscribed");
    return;
  }

  const selectedStocks = Array.from(
    document.querySelectorAll(".stocks input[type=checkbox]:checked")
  ).map(input => input.value);

  if (selectedStocks.length === 0) {
    alert("Please select at least one stock");
    return;
  }
  ws = new WebSocket("ws://localhost:8000/ws");
  ws.onopen = () => {
    console.log("Connected to WebSocket");
    statusText.textContent = "🟢 Connected";
    statusText.className = "status connected"; // reset class for connected
    subscribeBtn.disabled = true;
    unsubscribeBtn.disabled = false;
    ws.send(JSON.stringify({ stocks: selectedStocks }));
  };

  ws.onmessage = event => {
    console.log("Message received:", event.data);
    const updates = JSON.parse(event.data);
    stockTable.innerHTML = "";

    for (const stock in updates) {
      const row = document.createElement("tr");
      const stockCell = document.createElement("td");
      stockCell.textContent = stock;
      const priceCell = document.createElement("td");
      priceCell.textContent = `$${updates[stock]}`;
      row.appendChild(stockCell);
      row.appendChild(priceCell);
      stockTable.appendChild(row);
    }
  };

  ws.onerror = error => {
    console.error("WebSocket error:", error);
    statusText.textContent = "🔴 Error";
    statusText.className = "status error"; // new error class, optional to style
  };

  ws.onclose = () => {
    console.log("WebSocket closed");
    statusText.textContent = "🔴 Disconnected";
    statusText.className = "status disconnected";
    subscribeBtn.disabled = false;
    unsubscribeBtn.disabled = true;
    ws = null;
    stockTable.innerHTML = "";
  };
}
function unsubscribe() {
  if (ws) {
    ws.close();
  }
  statusText.textContent = "⚪ Unsubscribed";
  statusText.className = "status unsubscribed";
  stockTable.innerHTML = ""; 
  subscribeBtn.disabled = false;
  unsubscribeBtn.disabled = true;
}
subscribeBtn.addEventListener("click", subscribe);
unsubscribeBtn.addEventListener("click", unsubscribe);