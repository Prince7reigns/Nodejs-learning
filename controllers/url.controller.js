import { URL } from "../models/url.models.js";
import shortid from "shortid";

const handleGenerateNewShortURL = async( req,res) =>{
    const body = req.body

    if(!body.url) return res.status(400).json({error:"url is required"})

    const shortID = shortid(8)

    const url = await URL.create({
        shortUrl:shortID,
        redireactUrl:body.url,
        visitHistory:[]
    })

    return res.render("index",{
        id:url.shortUrl,
        url:url,
        user:req.user._id
    })
    return res
    .status(200)
    .json({id:shortID})
}

const handleVisiteURL = async(req,res)=>{
    const shortId = req.params.shortId;

    console.log(shortId)
    if(!shortId) return res.status(400).json({error:"Short Id Is required"})

    const entry = await URL.findOneAndUpdate(
        {shortUrl:shortId},
        {
            $push:{
                visitHistory:{
                   timestamp: Date.now()
                }
            }
        }
    )

    console.log(entry)

    return res.redirect(entry.redireactUrl)
}


const handleAnalytics = async (req,res)=>{
    const shortId = req.params.shortId

    if(!shortId) return res.status(400).json({error:"Short Id Is required"})

    const entry = await URL.findOne({shortId})

    return res.status(200)
    .json({totalCLick:entry.visitHistory.length,analytics:[entry.visitHistory]})
}
export {
    handleGenerateNewShortURL,
    handleVisiteURL,
    handleAnalytics
}