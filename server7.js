const app = require('express')();

app.get('/', (req, res) => {
  res.download('smile.jpg');
});

app.listen(3000, () => {
  console.log('View your image at http://localhost:3000');
});