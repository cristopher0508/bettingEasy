import Express from "express";
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import bodyParser from "body-parser";
import cors from 'cors'
import UserRouter from './routes/users.route.js'
import ProfileRouter from './routes/profile.route.js'
import BettingRouter from './routes/bettings.route.js'
import ParticipantRouter from './routes/participant.route.js'
import Notifications from './routes/notications.route.js'
import Rooms from './routes/betting_room.route.js'
import { createServer } from "http";
import {Server} from 'socket.io'
import { registerSockets } from "./sockets/index.js";
import fs from 'fs';
import path from 'path'

const app = Express();
const httpServer = createServer(app)
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

app.set("io", io)

const corsOptions = {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    optionsSuccessStatus: 200

}

import {fileURLToPath} from 'url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  '/uploads',
  Express.static(path.join(__dirname, 'uploads'))
);

app.use(cors(corsOptions))

app.use(morgan('dev'))
app.use(cookieParser())
app.use(bodyParser.json())
app.use(Express.urlencoded({extended:true}))
app.use('/uploads', Express.static('uploads'));
app.use("/api/user/",UserRouter)
app.use("/api/profile/", ProfileRouter)
app.use("/api/betting/", BettingRouter)
app.use("/api/participant/", ParticipantRouter)
app.use("/api/notifications/", Notifications)
app.use("/api/room/", Rooms)

registerSockets(io)

httpServer.listen(3000, () => {
    console.log("Server + Socket.IO on port 3000");
});