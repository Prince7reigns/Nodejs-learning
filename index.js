import express from "express"
import { connectToMongoDB } from "./Db/connect.js"
import Path from "path"
import { handleVisiteURL } from "./controllers/url.controller.js"
import cookieParser from "cookie-parser"

const app = express()
const PORT = 8001
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.set("view engine", "ejs"); //this tells express we are useing view engine ejs
app.set('views',Path.resolve("./views")) //this tell its path



import urlRoute from "./routes/url.route.js"
import staticRouter from "./routes/static.route.js"
import userRouter from "./routes/user.route.js"
import { verifyRole, verifyUser } from "./middleware/auth.js"
app.use(verifyUser)


app.use('/url',verifyRole(["NORMAL","ADMIN"]),urlRoute)
app.use('/',staticRouter)
app.use('/user',userRouter)


connectToMongoDB('mongodb://127.0.0.1:27017/short-url')
.then(()=>console.log('Your MongoDb is Connected'))






app.listen(PORT,()=>{
    console.log(`Ur Sarver is Running on Port ${PORT}`)
})