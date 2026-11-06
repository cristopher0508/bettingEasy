import db from '../config/db.js'

const createRoom = async(player_one,  post_id, anfitrion_id)=>{
    try{
        const query = `INSERT INTO betting_rooms(player_one,  post_id, anfitrion_id) VALUES (
        $1, $2, $3) RETURNING room_uuid`
        const result = await db.query(query, [player_one, post_id, anfitrion_id])
        return result.rows[0].room_uuid

    }catch(error){
        return `Error to create the room: ${error}`
    }

}