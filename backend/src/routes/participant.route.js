import Express from 'express'
import { createParticipant, getParticipantsByPost } from '../controllers/participant.controller.js'

const router = Express.Router()

router.post("/create-participant", createParticipant)
router.get("/getParticipants-by-post/:betting_post_id", getParticipantsByPost)

export default router