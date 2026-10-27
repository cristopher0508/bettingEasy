import UserModel from '../models/users.model.js'
import bcrypt from 'bcrypt'
import db from '../config/db.js'

export const SignUp = async(req, res)=>{
    console.log(req.body)

    const {username, email, password, confirmPassword} = req.body;

    try{
        if(password !== confirmPassword){
            return res.json({message: "Las contraseña no coinciden"})
        }
        const existsEmail =  await db.query('SELECT * FROM users WHERE email = $1', [email])
        if(existsEmail.rows.length > 0){
            return res.json({message:"User already exists"})
        }
        const hashedPassword = await  bcrypt.hash(password, 10)
        const newUser = await UserModel.createUser(username, email, hashedPassword)

        return res.status(200).json({message: "Usuario creado exitosamente", user:newUser})


    }catch(error){
        return res.json(error)
    }

} 

export const Signin = async(req, res)=>{
    console.log(req.body)

    const {email, password} = req.body

    try{
        const user = await UserModel.findUserByEmail(email)
        if(!user){
            return res.json({message: "User not already"})
        }
        const isMatched = await bcrypt.compare(password, user.password)
        if(!isMatched){
            return res.json({message: "Contraseña incorrecta!"})
            
        }
        const bettorProfile = await db.query("SELECT * FROM bettor_profile WHERE author_id = $1", [user.user_id])
        if(bettorProfile.rows.length > 0){
            return res.json({itsProfile: true, bettor:bettorProfile.rows[0]})
        }
        return res.json(user)

    }catch(error){
        return res.json({message: `Hubo un error: ${error}`})
    }
}