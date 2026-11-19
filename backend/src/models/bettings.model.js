import db from '../config/db.js'

const createBettings =async(betting_author_id, category, bettings)=>{
    try{
        const query = `INSERT INTO betting_posts(betting_category, betting_post_author_id) VALUES ($1, $2)
        RETURNING *`;
        const result = await db.query(query, [category, betting_author_id])
        const post_id = result.rows[0].betting_post_id

        for(const betting of bettings){
            const secondQuery = `INSERT INTO betting_question(betting_title, betting_images,
            betting_options, betting_post_id, betting_author_id) VALUES ($1, $2, 
            ARRAY(
            SELECT elemento
            FROM jsonb_array_elements($3::JSONB) AS elemento)
            , $4, $5);
            `
            const secondResult = await db.query(secondQuery, [betting.betting_title,
            betting.betting_images, JSON.stringify(betting.betting_options), post_id, betting_author_id])        

        }

        const updateQueryPost = `UPDATE betting_posts SET betting_questions = ARRAY(
            SELECT elemento
            FROM jsonb_array_elements($1::JSONB) AS elemento)
         WHERE betting_post_id = $2`
        const updateResultPost = await db.query(updateQueryPost, [JSON.stringify(bettings), post_id])

        return "El post se creo correctamente"

    }catch(error){
        return `Hubo un error : ${error}`
    }

} 

const allBettingsPosts = async() =>{
    try{
        const query = `SELECT p.*, b.bettor_name, b.bettor_image FROM betting_posts p JOIN bettor_profile b
        ON p.betting_post_author_id = b.bettor_id ORDER BY p.created_at DESC`
        const result = await db.query(query)
        return result.rows

    }catch(error){
        return `Hubo un error: ${error}`
    }
}


const bringPostbyCategory = async(category, player_one, player_two) =>{
    try{
        const query = `SELECT * FROM betting_posts WHERE betting_category = $1 AND betting_post_author_id <> $2
        AND betting_post_author_id <> $3`
        const result = await db.query(query, [category, player_one, player_two])
        return result.rows


    }catch(error){
        return `No se pudieron traer los post : ${error}`
    }

}

const updatePointsPost = async(betting_post_id)=>{
    try{
        const query = `UPDATE betting_posts SET betting_points = betting_points + 20 WHERE betting_post_id = $1`
        const result = await db.query(query, [betting_post_id])
        return result.rows


    }catch(error){
        return `hubo un error al actualizar los puntos del post: ${error}`
    }
}

export default {createBettings, allBettingsPosts, bringPostbyCategory, updatePointsPost}