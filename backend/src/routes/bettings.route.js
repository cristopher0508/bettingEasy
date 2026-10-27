import Express from 'express';
import { createBettings, allBettingsPosts } from '../controllers/bettings.controller.js';
import {uploadImages} from '../config/multerImages.js'

const router = Express.Router()

router.post("/create-betting",uploadImages.any(), createBettings)
router.get("/allposts", allBettingsPosts)

export default router