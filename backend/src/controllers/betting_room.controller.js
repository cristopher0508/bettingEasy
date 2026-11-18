import Posts from '../models/bettings.model.js'
import Room from '../models/betting_room.model.js'

export const createRoom = async(req, res)=>{
    try{
        console.log(req.body)
        const {rol, category, anfitrion_id, coins_wagered} = req.body

        const bringPosts = await Posts.bringPostbyCategory(category, anfitrion_id, req.body.players[0].bettor_id)
        console.log(bringPosts)
        const idsPosts = bringPosts.map((post)=>post.betting_post_id)
        const numberRandom = idsPosts.length == 1 && idsPosts.length > 0 ? idsPosts[0] : idsPosts[Math.floor(Math.random()*idsPosts.length)]
        let newRoom ;
        if(rol == 'Participante'){
            newRoom = await Room.createRoom(rol, anfitrion_id, req.body.players[0].bettor_id, numberRandom, anfitrion_id, category, parseInt(coins_wagered))
            return res.json(newRoom)
        }
        return res.json({message: "Los mensajes llegaron"})

    }catch(error){
        return res.json({message: `Hubo un error con el controlador de crear room: ${error}`})
    }
}

export const updateRoom = async(req, res)=>{
    try{
        const {player_two, room_uuid} = req.body
        const updatedRoom = await Room.updateRoomUUID(room_uuid, player_two)
        const io = req.app.get('io')
        io.to(room_uuid).emit("room-data", updatedRoom)
        return res.json({message: "se actualizaron los datos estas dentro"})


    }catch(error){
        return res.json({message: `error al actualizar la sala: ${error}`})
    }
}