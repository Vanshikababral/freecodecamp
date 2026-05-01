const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for freeCodeCamp testing
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Root route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// Handler for timestamp logic
function handleDate(req, res) {
  const date = req.params.date;

  let dateObj;

  if (!date) {
    // No date provided — use current date
    dateObj = new Date();
  } else if (!isNaN(date)) {
    // Input is a Unix timestamp (numeric string)
    dateObj = new Date(parseInt(date));
  } else {
    // Input is a date string
    dateObj = new Date(date);
  }

  // Check for invalid date
  if (dateObj.toString() === 'Invalid Date') {
    return res.json({ error: 'Invalid Date' });
  }

  res.json({
    unix: dateObj.getTime(),
    utc: dateObj.toUTCString()
  });
}

// API endpoints
app.get('/api', handleDate);
app.get('/api/:date', handleDate);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Timestamp Microservice listening on port ${PORT}`);
});
