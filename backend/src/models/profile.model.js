import db from '../config/db.js'

const createProfile = async(name, description, image, age,author)=>{

    try{
       const query = `INSERT INTO bettor_profile(bettor_name, bettor_description, bettor_age, 
       bettor_image, author_id)
       VALUES($1, $2, $3, $4, $5) RETURNING *;`

       const result = await db.query(query, [name, description,age, image, author])
       
       return result.rows[0]



    }catch(error){
        return `Hubo un error : ${error}`
    }

} 

const showProfile = async(id)=>{
    try{
        const query = `SELECT 
        p.*,
        bp.*
        FROM bettor_profile AS p
        LEFT JOIN betting_posts AS bp ON  bp.betting_post_author_id = p.bettor_id WHERE p.bettor_id = $1`
        const result = await db.query(query, [id])
        return result.rows

    }catch(error){
        return `Hubo un error: ${error}`
    }
}

const searchProfile = async(bettor_name)=>{
    try{
        const terminoQuery = `%${bettor_name}%`
        const query = `SELECT bettor_id, bettor_name, bettor_image FROM bettor_profile WHERE bettor_name ILIKE $1`
        const result = await db.query(query, [terminoQuery])
        return result.rows;

        
    }catch(error){
        return `Error en el servidor del perfil: ${error}`
    }
}

const updatePointsProfile = async(bettor_id)=>{
    try{
        const query = `UPDATE bettor_profile SET bettor_points = bettor_points + 10 WHERE bettor_id = $1`
        const result = await db.query(query, [bettor_id])
        return result.rows

    }catch(error){
        return `Error al actualizar puntos del perfil: ${error}`
    }
}

export default {createProfile, showProfile, searchProfile, updatePointsProfile}