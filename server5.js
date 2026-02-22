const express = require('express');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'server5.html'));
});

app.listen(3000, () => console.log('File server: http://localhost:3000'));