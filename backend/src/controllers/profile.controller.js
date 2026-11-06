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

export const showProfile = async(req, res)=>{
    try{
        const {id} = req.params
        const profileId = parseInt(id)
        const profile = await ProfileModel.showProfile(profileId)
        return res.json(profile)

    }catch(error){
        return res.json({message: `Error: ${error}`})
    }
}

export const searchProfile = async(req, res)=>{
    try{
    const {bettor_name} = req.query
    const bettor_profile = await ProfileModel.searchProfile(bettor_name)
    return res.json(bettor_profile)
    }catch(error){
        return res.json({message: `Error al buscar perfil : ${error}`})
    }
}