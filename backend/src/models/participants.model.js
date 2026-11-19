import db from '../config/db.js'
import Notifications from './notification.model.js'
import Profile from '../models/profile.model.js'
import Post from './bettings.model.js'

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
        await Post.updatePointsPost(betting_post_id)
        if(betting_result == "won"){
            await Profile.updatePointsProfile(participant_id)
        }
        
        await Notifications.createNotification(1, participant_id, betting_owner_post_id, betting_post_id)

        return " hay un participante nuevo"
        


    }catch(error){
        return `hubo un error: ${error}`
    }
}

const getParticipantsByPost = async(betting_post_id)=>{
    try{
        const query = `SELECT p. *, b.bettor_id, bettor_name, bettor_image FROM bettor_participants p JOIN bettor_profile b 
        ON p.participant_id = b.bettor_id WHERE betting_post_id = $1 ORDER BY created_at DESC`

        const result = await db.query(query, [betting_post_id])
        return result.rows
        
    }catch(error){
        return `Hubo un error : ${error}`
    }
}

export default {createParticipant, getParticipantsByPost}