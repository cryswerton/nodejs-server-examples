const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
        <h1 style="color: #4A90E2;">Hello from Express!</h1>
        <p>This is a <strong>simple HTML</strong> response.</p>
      </body>
    </html>
  `);
});

app.listen(3000, () => console.log('HTML server: http://localhost:3000'));