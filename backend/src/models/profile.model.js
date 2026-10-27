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

export default {createProfile}