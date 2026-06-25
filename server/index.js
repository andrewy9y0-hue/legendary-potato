const express = require('express');
const cors = require('cors');
const path = require('path');

// Load the sample data shipped with this mock server
const sheetData = require('./coffee_sheet_data.json');

const app = express();
app.use(cors());
app.use(express.json());

// Serve the repository root as static so the existing index.html can be opened via this server
app.use(express.static(path.join(__dirname, '..')));

// API endpoint used by the front-end: returns the sheet snapshot
app.get('/coffee_sheet_data.json', (req, res) => {
  // Add a small source meta so UI can detect live sync timestamp
  const payload = Object.assign({ source: { syncedAt: new Date().toISOString() } }, sheetData);
  res.json(payload);
});

// Alternative API path
app.get('/api/sheets', (req, res) => {
  const payload = Object.assign({ source: { syncedAt: new Date().toISOString() } }, sheetData);
  res.json(payload);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Coffee sheet mock server listening on http://localhost:${port}`));
