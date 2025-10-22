const express = require('express');
const path = require('path');
const fs = require('fs');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Static assets
app.use('/public', express.static(path.join(__dirname, '../public')));

// Serve homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Serve admin page
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin.html'));
});

const contentFilePath = path.join(__dirname, '../data/content.json');

function readContent() {
  try {
    const raw = fs.readFileSync(contentFilePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return {};
  }
}

function writeContent(data) {
  fs.mkdirSync(path.dirname(contentFilePath), { recursive: true });
  fs.writeFileSync(contentFilePath, JSON.stringify(data, null, 2), 'utf8');
}

// Content API
app.get('/api/home', (req, res) => {
  res.json(readContent());
});

app.put('/api/home', (req, res) => {
  const body = req.body || {};
  writeContent(body);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


