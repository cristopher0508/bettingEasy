import db from '../config/db.js'
import Notifications from './notification.model.js'

const createParticipant  = async(participant_id, betting_post_id, betting_owner_post_id, betting_result)=>{
    try{
        if(participant_id === betting_owner_post_id){
            return "no puedes participar de tu propio post"       
        }
        const exitsParticipant = await db.query(`SELECT * FROM bettor_participants WHERE participant_id = $1 AND 
            betting_post_id = $2`, [participant_id, betting_post_id])
        if(exitsParticipant.rows > 0){
            return "Ya has participado en este post"
        }
        const query = `INSERT INTO bettor_participants(participant_id, betting_post_id,
        betting_owner_post_id, betting_result) VALUES ($1, $2, $3, $4);`

        await db.query(query, [participant_id, betting_post_id, betting_owner_post_id, betting_result])

        
        await Notifications.createNotification(1, participant_id, betting_owner_post_id, betting_post_id)

        return " hay un participante nuevo"
        


    }catch(error){
        return `hubo un error: ${error}`
    }
}

export default {createParticipant}