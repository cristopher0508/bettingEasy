import Express from 'express'
import { CreateProfile } from "../controllers/profile.controller.js";
import upload from '../config/multer.js';

const router = Express.Router()

router.post("/create-profile",upload.single('image'), CreateProfile)


export default router;