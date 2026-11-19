import db from '../config/db.js'

const createNotification=async(type, sender, recipient, post_id, room_uuid)=>{
    let query 
    let result;
    let message;
    switch(type){
        case 1:
            query = `INSERT INTO betting_notifications(
            betting_notification_type, betting_notification_sender,
            betting_notification_recipient, betting_notification_post_id,
            betting_notification_message) VALUES ($1, $2, $3, $4, $5)`
            message = "participo en tu post"
            result = await db.query(query,[type, sender, recipient, post_id, message])
            return `Notification has been created`
            break;
        case 2:
            query = `INSERT INTO betting_notifications(
            betting_notification_type, betting_notification_sender,
            betting_notification_recipient, betting_notification_post_id,
            betting_notification_message, room_uuid) VALUES ($1, $2, $3, $4, $5, $6)`
            message = "te invito a participar en su room"
            result = await db.query(query, [type, sender, recipient, post_id, message, room_uuid])
            return `Notification has been created`;
            break;
        default:
            return `Por favor elije un numero correspondiente`


    }
}

const getNotifications = async(bettor_id)=>{
    try{
    const query =`SELECT n.*, b.bettor_id, b.bettor_name, b.bettor_image FROM betting_notifications n JOIN bettor_profile b
    ON n.betting_notification_sender = b.bettor_id WHERE betting_notification_recipient = $1 ORDER BY created_at DESC`
    const result = await db.query(query, [bettor_id])
    return result.rows
    }catch(error){
        return `Hubo un error ${error}`

    }

    

}

const updateNotificationById = async(bettor_id)=>{
    try{
        const query = `UPDATE betting_notifications SET betting_notification_is_read = true WHERE 
        betting_notification_recipient = $1`

        const result = await db.query(query, [bettor_id])
        return result.rows


    }catch(error){
        return `Error al actualizar notificacion: ${error}`

    }
}

export default {createNotification, getNotifications, updateNotificationById}