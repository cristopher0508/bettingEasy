import db from '../config/db.js'


const createUser = async(username, email, password)=>{
    const query = 'INSERT INTO users(username, email, password) VALUES ($1, $2, $3) RETURNING *;'

    const result = await db.query(query, [username, email, password])

    return result.rows[0]

}

const findUserByEmail = async(email)=>{
    try{
        const query = 'SELECT * FROM users WHERE email = $1'

        const result = await db.query(query, [email])

        return result.rows[0]

    }catch(error){
        console.log(`Hubo un error`)
        return `Hubo un error: ${error}`
    }
}



export default {createUser, findUserByEmail}