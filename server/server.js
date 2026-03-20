 
import express from "express";
import http from "http"
import {Server} from "socket.io"
import { Redis } from "@upstash/redis";
import cors from "cors";
import dotenv from "dotenv";
const app = express();
app.use(express.json());

dotenv.config();
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

app.use(cors({
  origin: "http://localhost:3000",
}));

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});
app.post("/notify",async(req,res)=>{
    const {title,time,icon} = req.body;
    await redis.lpush("notifications",JSON.stringify({
        title,icon,time
    }))
    await redis.ltrim("notifications", 0, 49);
    io.emit("new_notification",{
        title,icon,time
    })
    res.json({message:"notification is sent"})
})
app.get("/notifications",async(req,res)=>{
    const data = await redis.lrange("notifications",0,49)
    const notifications = data.map(item =>
  typeof item === "string" ? JSON.parse(item) : item
);
    res.json(notifications);
})
io.on("connection",(socket)=>{
    console.log("socket is connected",socket.id)
    socket.on("disconnect",()=>{
        console.log("user disconnected ",socket.id)
    })
})

const PORT = 5000;


server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});