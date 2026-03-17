import mongoose from "mongoose";

export async function connectMongodb(url){
    return  await mongoose.connect(url)
}