import Notification from '../models/notification.model.js'

export const getNotification = async(req, res)=>{
    const {bettor_id} = req.params
    const getNotifications = await Notification.getNotifications(bettor_id)
    return res.json(getNotifications)
}