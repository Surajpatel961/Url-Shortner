import express from "express"
import mongoose from "mongoose";
import { connectMongodb } from "./connect.js";
import routeHandler from "./routes/url.js";
import { HandleGetRequest } from "./controllers/url.js";

const app = express();
const port = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

connectMongodb("mongodb://localhost:27017/urlShortner")
.then(() => console.log("mongodb connected"))

app.use("/url" , routeHandler)

app.get("/:Id" , HandleGetRequest)

app.listen(port , ()=>{
    console.log(`Server Started at port  ${port}`)
})
