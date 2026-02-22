import express, { Request, Response } from 'express';

const app = express();
const port: number = 3000;

app.get('/', (req: Request, res: Response) => {
  res.send("Hello, I'm an Express server.");
});

app.listen(port, () => {
  console.log(`TS Server is purring at http://localhost:${port}`);
});