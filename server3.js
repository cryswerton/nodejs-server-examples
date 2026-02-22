const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({
    message: "Hello! This is a JSON response",
    status: "success",
    data: 2026
  });
});

app.listen(3000, () => {
  console.log(`JSON server is live at http://localhost:3000`);
});