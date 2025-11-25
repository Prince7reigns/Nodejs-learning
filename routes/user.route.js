import express from "express"
import { handelUserLogin, handelUserSignup } from "../controllers/user.controller.js"
import { upload } from "../middleware/multer.js"


const router = express.Router()

router.post("/",upload.single("userProfile"),handelUserSignup)
router.post("/login",handelUserLogin)

export default router