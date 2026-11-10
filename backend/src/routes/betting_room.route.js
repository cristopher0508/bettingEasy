import Express from 'express'
import { createRoom, updateRoom } from '../controllers/betting_room.controller.js'

const router = Express.Router()

router.post("/create-room", createRoom)
router.put("/update-room",  updateRoom)

export default router