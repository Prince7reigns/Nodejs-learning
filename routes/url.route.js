import express from "express"
import { handleGenerateNewShortURL, handleVisiteURL,handleAnalytics } from "../controllers/url.controller.js"


const router = express.Router()


router.post('/',handleGenerateNewShortURL)
router.get('/:shortId',handleVisiteURL)
router.get('/analytics/:shortId',handleAnalytics)

export default router