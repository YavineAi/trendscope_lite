const express = require('express');
const path = require('path');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Keyword API
app.post('/api/keywords', async (req, res) => {
  const { query } = req.body;
  if (!query) return res.json({ keywords: [] });
  const keywords = [
    query,
    query + " ideas",
    query + " trends",
    "best " + query,
    "cheap " + query,
    query + " tutorial",
    query + " 2025"
  ];
  res.json({ keywords });
});

// Listing Grader
app.post('/api/grader', (req, res) => {
  const { title, tags, description } = req.body;
  let score = 0;
  if (title && title.length > 10) score += 30;
  else score += Math.floor((title.length / 10) * 30);
  if (tags && tags.length >= 5) score += 30;
  else score += Math.floor((tags.length / 5) * 30);
  if (description && description.length > 50) score += 40;
  else score += Math.floor((description.length / 50) * 40);
  res.json({ score });
});

// Store Analyzer mock
app.post('/api/store', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.json({ error: "No URL provided" });
  const keywords = {
    "halloween": 12,
    "christmas": 8,
    "coffee": 5,
    "tshirt": 3,
    "bundle": 7
  };
  res.json({ keywords });
});

// Trending Ideas
app.get('/api/trending', async (req, res) => {
  const ideas = [
    { title: "Halloween 2025 trends", img: "https://via.placeholder.com/150", desc: "Latest spooky ideas" },
    { title: "Christmas decor ideas", img: "https://via.placeholder.com/150", desc: "Holiday trending searches" },
    { title: "Top Etsy designs", img: "https://via.placeholder.com/150", desc: "What’s hot on Etsy right now" }
  ];
  res.json({ ideas });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
