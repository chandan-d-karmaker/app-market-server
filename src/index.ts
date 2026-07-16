import express, { type Request, type Response, type Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send({
    message: 'Hello, TypeScript Express Server is running!',
    status: 'success'
  });
});

app.get('/api/users', (req: Request, res: Response) => {
  const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
  ];
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on ${PORT}`);
});