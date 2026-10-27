import db from '../config/db.js'

const createNotification=async(type, sender, recipient, post_id)=>{
    const query = `INSERT INTO betting_notifications(
    betting_notification_type, betting_notification_sender,
    betting_notification_recipient, betting_notification_post_id,
    betting_notification_message) VALUES ($1, $2, $3, $4, $5)`
    let result;
    let message;
    switch(type){
        case 1:
            message = "participo en tu post"
            result = await db.query(query,[type, sender, recipient, post_id, message])
            return `notification has been created`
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

export default {createNotification, getNotifications}