import mongoose, { Schema } from "mongoose";


const userSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        
    },
    role:{
        type:String,
        required:true,
        default:"NORMAL"
    },
    profile:{
        type:String,
        required:true
    }
},{timestamps:true})


const User = mongoose.model('user',userSchema)


export {User}