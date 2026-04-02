const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const GAMES_FILE = path.join(__dirname, 'games.json');

app.use(express.json());
app.use(express.static(__dirname));

app.get('/games', (req, res) => {
  const games = JSON.parse(fs.readFileSync(GAMES_FILE, 'utf8'));
  res.json(games);
});

app.post('/games', (req, res) => {
  const games = req.body;
  if (!Array.isArray(games)) return res.status(400).json({ error: 'Expected an array' });
  fs.writeFileSync(GAMES_FILE, JSON.stringify(games, null, 2));
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Arsenal running at http://localhost:${PORT}`));
