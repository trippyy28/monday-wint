const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// קריאה של כל הדוחות
app.get('/reports', (req, res) => {
  const data = fs.readFileSync('data.json', 'utf8');
  res.json(JSON.parse(data || '[]'));
});

// הוספת דוח חדש
app.post('/reports', (req, res) => {
  const newReport = req.body;
  const existing = JSON.parse(fs.readFileSync('data.json', 'utf8') || '[]');
  existing.push(newReport);
  fs.writeFileSync('data.json', JSON.stringify(existing, null, 2));
  res.json({ status: 'saved' });
});

// הוספת מספר דוחות בבת אחת
app.post('/reports/batch', (req, res) => {
  const newReports = req.body;
  if (!Array.isArray(newReports)) {
    return res.status(400).json({ error: 'expected an array of reports' });
  }
  const existing = JSON.parse(fs.readFileSync('data.json', 'utf8') || '[]');
  for (const r of newReports) {
    existing.push(r);
  }
  fs.writeFileSync('data.json', JSON.stringify(existing, null, 2));
  res.json({ status: 'saved', count: newReports.length });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
