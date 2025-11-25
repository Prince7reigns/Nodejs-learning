import express from "express"
import { URL } from "../models/url.models.js"
import { verifyRole } from "../middleware/auth.js"


const router = express.Router()

router.get("/urls/admin",verifyRole(["ADMIN"]),async(req,res)=>{
    const allurls =await URL.find({})
    return res.render("index",{
        urls:allurls
    })
})


router.get("/",verifyRole(["NORMAL","ADMIN"]),async(req,res)=>{
    const id = req.user._id
    const allurls =await URL.find({user:id})
    return res.render("index",{
        urls:allurls
    })
})



router.get("/signup",async(req,res)=>{
   return res.render('signup')
})



router.get("/login",async(req,res)=>{
   return res.render('login')
})




export default router