import express, { Request, Response } from 'express';
import { connectDB } from './config/db';

const app = express();
const PORT = 3000;

connectDB(); // Connect to the database
import redis  from "./config/redis"  // Connect to Redis
import authRoutes from './routes/auth-routes';
redis.set("key", "value")

// Middleware to parse JSON
app.use(express.json());


// Route example
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Node + TypeScript + Express!');
});

app.use('/api/auth', authRoutes);


//===============================io
import http from 'http';
import { initSocket } from './socket';

const server = http.createServer(app);

initSocket(server);

server.listen(4000, () => {
  console.log('🚀 Server + Socket running on port 3000');
});


// Start server
app.listen(PORT, () => {
  console.log(`
    Server running at http://localhost:${PORT}
    `);
});
