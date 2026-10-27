import ProfileModel from '../models/profile.model.js'

export const CreateProfile = async(req, res)=>{
    try{
    const {name, description, age,author} = req.body
    const {filename} = req.file;

    if(parseInt(age)< 15){
        return res.json({message:"No puedes registrarte eres menor para esto"})
    }

    const newProfile = await ProfileModel.createProfile(name, description, filename, parseInt(age), parseInt(author))
    return res.json({message: `perfil creado exitosamente`, profile:newProfile})
    

    }catch(error){
        return res.json({message:`Hubo un error : ${error}`})
    }
    
}