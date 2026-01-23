import express, { Request, Response } from 'express';
import { connectDB } from './config/db';

const app = express();
const PORT = 3000;

connectDB(); // Connect to the database
import redis  from "./config/redis"  // Connect to Redis
import authRoutes from './routes/auth-routes';
import userRoutes from './routes/user-routes';
import chatRoutes from './routes/chat-routes';

redis.set("key", "value")

// Middleware to parse JSON
app.use(express.json());


// Route example
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Node + TypeScript + Express!');
});

app.use('/api/auth', authRoutes);

app.use('/api/user', userRoutes);
app.use('/api/chat', chatRoutes);

//===============================io
import http from 'http';
import { initSocket } from './socket';

const server = http.createServer(app);

initSocket(server);



// Start server
server.listen(PORT, () => {
  console.log(`
    Server running at http://localhost:${PORT}
    `);
});
