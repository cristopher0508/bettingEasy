import Express from 'express';
import { SignUp } from '../controllers/users.controller.js';
import {Signin} from '../controllers/users.controller.js'

const router = Express.Router()

router.post("/sign-up", SignUp)
router.post("/sign-in", Signin)

export default router;