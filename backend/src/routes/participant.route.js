import Express from 'express'
import { createParticipant } from '../controllers/participant.controller.js'

const router = Express.Router()

router.post("/create-participant", createParticipant)

export default router