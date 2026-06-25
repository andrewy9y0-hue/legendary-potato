# Coffee sheet mock server

This folder contains a small Express server to serve a sample coffee_sheet_data.json payload used by index.html in this repo.

Why
- The front-end expects a file named `coffee_sheet_data.json` (it fetches `coffee_sheet_data.json?cache=...`).
- Running this server will expose that file at `http://localhost:3000/coffee_sheet_data.json` and at `/api/sheets`.
- The server also serves the repository root so you can open the UI at `http://localhost:3000/` while developing.

How to run

1. cd server
2. npm install
3. npm start

Then open http://localhost:3000/ in your browser. The UI's "Sync Sheets" / simulate load will fetch the mock data from the server.

Notes
- This is a local development mock server only. Do NOT use it as a production API.
- You can replace `server/coffee_sheet_data.json` with a live export from Google Sheets (JSON) when you're ready to integrate.
