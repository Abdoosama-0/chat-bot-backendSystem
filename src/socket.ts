import { Server, Socket } from 'socket.io';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
const token = '123'
const prisma = new PrismaClient();

// Extend Socket type to include 'user'
declare module 'socket.io' {
  interface Socket {
    user?: any;
  }
}

export const initSocket = (httpServer: any) => {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });
//===========================ensure the jwt
io.use((socket, next) => {
  // Token بيتبعت من العميل في handshake.auth
const token = socket.handshake.query.token;
  if (!token) return next(new Error("Unauthorized"));
console.log("Received token:", token);

  try {
    const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string);
    socket.user = decoded;
    next();
  } catch (err){
    console.error("Token verification error:", err);
    next(new Error("Unauthorized: invalid token2"));
  }
});

//=====================================
  io.on('connection', (socket) => {
    console.log('🟢 User connected:', socket.id );
    console.log('🟢 username:', socket.user.username );

    // socket.on('join', (userId: number) => {
    //   socket.join(`user:${userId}`);
    //   console.log(`User ${userId} joined personal room`);
    // });


    socket.on('disconnect', () => {
      console.log('🔴 User disconnected:', socket.id);
    });
  });

  return io;
};
