import Participant from '../models/participants.model.js'

export const createParticipant = async(req, res)=>{
    try{
        console.log(req.body)
        const {participant_id, betting_post_id, betting_owner_post_id, betting_result}=req.body
        if(participant_id === betting_owner_post_id){
            return res.json({message:"No puedes participar si eres el dueño del post"})
        }
        const newParticipant = await Participant.createParticipant(participant_id, betting_post_id, betting_owner_post_id, betting_result)
        return res.json(newParticipant)
        
    }catch(error){
        return res.json({message: `Hubo un error: ${error}`})

    }
}

export const getParticipantsByPost = async(req, res)=>{
    try{
        const {betting_post_id}= req.params
        const participant = parseInt(betting_post_id)
        const getParticipants = await Participant.getParticipantsByPost(participant)
        return res.json(getParticipants)

    }catch(error){
        return res.json(error)
    }
}