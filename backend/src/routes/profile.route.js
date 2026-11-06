import Express from 'express'
import { CreateProfile, showProfile, searchProfile } from "../controllers/profile.controller.js";
import upload from '../config/multer.js';

const router = Express.Router()

router.post("/create-profile",upload.single('image'), CreateProfile)
router.get("/profile/:id", showProfile)
router.get("/search-profile", searchProfile)

export default router;