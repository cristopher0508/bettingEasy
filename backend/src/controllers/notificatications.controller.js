import Notification from '../models/notification.model.js'

export const getNotification = async(req, res)=>{
    const {bettor_id} = req.params
    const getNotifications = await Notification.getNotifications(bettor_id)
    return res.json(getNotifications)
}

export const updateNotificationById = async(req, res)=>{
    const {bettor_id} = req.params
    console.log(parseInt(bettor_id))
    const updateNotifications = await Notification.updateNotificationById(parseInt(bettor_id))
    return res.json(updateNotifications)
}