import db from '../config/db.js'
import notificationModel from './notification.model.js';

const createRoom = async(rol, player_one, player_two, post_id, anfitrion_id, category, coins_wagered)=>{
    try{
        let query;
        let result;
        if(rol == "Participante"){
        query = `INSERT INTO betting_rooms(player_one,  post_id, anfitrion_id, betting_room_category, coins_wagered) VALUES (
        $1, $2, $3, $4, $5) RETURNING room_uuid`

        result = await db.query(query, [player_one, post_id, anfitrion_id, category, coins_wagered])
        await notificationModel.createNotification(2, anfitrion_id, player_two, post_id, result.rows[0].room_uuid)
        return result.rows[0].room_uuid
        }else if(rol == "Anfitrion"){
            query = `INSERT INTO betting_rooms(player_one, player_two, post_id, anfitrion_id, betting_room_category, coins_wagered)
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING room_uuid`
            result = await db.query(query, [player_one, player_two, post_id, anfitrion_id, category, coins_wagered])
            await notificationModel.createNotification(2, anfitrion_id, player_one, post_id, result.rows[0].room_uuid)
            await notificationModel.createNotification(2, anfitrion_id, player_two, post_id, result.rows[0].room_uuid)

            return result.rows[0].room_uuid
        }

    }catch(error){
        return `Error to create the room: ${error}`
    }

}

const getRoomUUID = async(roomUUID)=>{
    try{
    const query = `SELECT br.*, to_jsonb(bp) AS post,
            to_jsonb(p1) AS player_one_profile,
            to_jsonb(p2) AS player_two_profile
     FROM betting_rooms br
     JOIN betting_posts bp ON bp.betting_post_id = br.post_id
     JOIN bettor_profile p1 ON p1.bettor_id = br.player_one
     LEFT JOIN bettor_profile p2 ON p2.bettor_id = br.player_two
     WHERE br.room_uuid = $1`
    const result = await db.query(query, [roomUUID])
    return result.rows[0]

    }catch(error){
        return `Error al traer el post : ${error}`
    }
    
    

}

const updateRoomUUID = async (roomUUID, player_two) =>{
    try{
        const query = `UPDATE betting_rooms SET player_two = $1, status = $2, started_at = NOW() WHERE room_uuid = $3 
        RETURNING *`
        const result = await db.query(query, [player_two, "ongoing", roomUUID])
        return `Sala actualizada : ${result}`

    }catch(error){
        return `Error al actualizar el room ${error}`
    }
}

export default {createRoom, getRoomUUID, updateRoomUUID}