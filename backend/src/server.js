import express from "express";
import cors from "cors";
import { initializeDbConnection } from "./db";
import {routes} from "./routes";
import { authMiddleware } from "./utils/authMiddleware";
import { protectedRoutes } from "./protectedRoutes";


const PORT = process.env.PORT || 8080;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/ping", (req, res)=> {
    res.send("PONG back at you...");
});

routes.map((route) => app[route.method](route.path, route.handler));

app.use("/", authMiddleware);

protectedRoutes.map((route) => app[route.method](route.path, route.handler));

initializeDbConnection().then(()=> {
    app.listen(PORT, ()=> 
        console.log(`MERN server is listening on port ${PORT}...`)
    );
});
