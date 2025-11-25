import mongoose, { Schema } from "mongoose";


const urlSchema = new Schema({
    shortUrl:{
        type:String,
        required:true,
        unique:true
    },
    redireactUrl:{
        type:String,
        required:true
    },
    visitHistory:[{
        timestamp:{
            type:Number
        }
    }],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    }
},{timestamps:true})


export const URL = mongoose.model('url',urlSchema)