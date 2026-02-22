const express = require('express');
const path = require('path');
const app = express();

app.get('/image', (req, res) => {
  const imagePath = path.join(__dirname, 'smile.jpg');
  res.sendFile(imagePath);
});

app.listen(3000, () => {
  console.log('View your image at http://localhost:3000/image');
});