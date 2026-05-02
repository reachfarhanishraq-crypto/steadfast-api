const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const SF_BASE = 'https://portal.packzy.com/api/v1';

// Get your keys from Steadfast admin and put them here
const API_KEY = process.env.SF_API_KEY;
const SECRET_KEY = process.env.SF_SECRET_KEY;

app.post('/create_order', async (req, res) => {
  const sfRes = await fetch(`${SF_BASE}/create_order`, {
    method: 'POST',
    headers: {
      'Api-Key': API_KEY,
      'Secret-Key': SECRET_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req.body),
  });
  const data = await sfRes.json();
  res.status(sfRes.status).json(data);
});

app.get('/status/:cid', async (req, res) => {
  const sfRes = await fetch(`${SF_BASE}/status_by_cid/${req.params.cid}`, {
    headers: { 'Api-Key': API_KEY, 'Secret-Key': SECRET_KEY },
  });
  const data = await sfRes.json();
  res.status(sfRes.status).json(data);
});

app.listen(process.env.PORT || 3000, () => console.log('Proxy running'));
