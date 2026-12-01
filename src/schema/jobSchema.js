import { Schema } from "mongoose";

export const jobSchema = Schema({
    title: {type:String, required:[true, "is required title"]},
    location: {type:String, required:[true, "is required location"]},
    color: {type:String},
})