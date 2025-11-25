import { User } from "../models/users.models.js";
import {v4} from "uuid"
import { setUser } from "../service/auth.js";



const handelUserSignup = async(req,res)=>{
    const {name,email,password,file}=req.body

    

    if(!name || !email || !password,file)  return res.render("signup",{error:"Please enter all the data"})

    const path = req.file.path
    
    await User.create({
        name,
        email,
        password,
        profile:path
    }) 

    return res.redirect("/")
}

const handelUserLogin = async(req,res)=>{
    const {email,password} = req.body

    const user =  await User.findOne({
        email,
        password
    })

    if(!user) return res.render('login',{error:"invailid email or password"})

     const token =  setUser(user)


    res.cookie("Token",token)

    return res.redirect("/")
}


export {
    handelUserSignup,
    handelUserLogin
}