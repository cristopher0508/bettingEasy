import Express from 'express'
import { getNotification } from '../controllers/notificatications.controller.js'

const router = Express.Router()

router.get("/get-notifications/:bettor_id", getNotification)

export default router