import mongoose from "mongoose";
import { timeStamp } from "node:console";

const UrlSchema = new mongoose.Schema({
    ShortUrl:{
        type:String,
        required:true,
        unique:true,
    },
    redirectUrl:{
        type:String,
        required:true,
    },
    visitHistory:[{timeStamp:{type:Number}}]
},{timestamps:true})

const Url =  mongoose.model('url', UrlSchema);

export default Url;