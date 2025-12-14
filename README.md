# Stock Broker Client Web Dashboard

## Features
- Email-based login
- Subscribe to 5 stocks (GOOG, TSLA, AMZN, META, NVDA)
- Real-time stock price updates every second
- Multiple users supported using WebSockets
- Random price simulation (no real API)

## How to Run
1. Start backend:
   cd backend
   uvicorn main:app --reload

2. Open frontend:
   Open frontend/index.html in browser

3. Login using different emails in multiple tabs to test async updates
