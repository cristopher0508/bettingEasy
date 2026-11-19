import Express from 'express'
import { getNotification, updateNotificationById } from '../controllers/notificatications.controller.js'

const router = Express.Router()

router.get("/get-notifications/:bettor_id", getNotification)
router.put("/update-notifications/:bettor_id", updateNotificationById)

export default router