const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, I\'m an Express server.');
});

app.listen(3000, () => {
  console.log(`Server is purring at http://localhost:3000`);
});