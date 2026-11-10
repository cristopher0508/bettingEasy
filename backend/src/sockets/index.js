import Room from '../models/betting_room.model.js'

export const registerSockets = (io)=>{
    io.on("connection", async(socket)=>{
        try{
        console.log(`Usuario conectado: ${socket.id}`)

        socket.on("join-room", async(roomUUID)=>{
            socket.join(roomUUID);
            console.log(`Usuario ${socket.id} se unio a la sala : ${roomUUID}`)

            const room = await Room.getRoomUUID(roomUUID)
            console.log(room)
            if(room === null || room == undefined || !room){
               return socket.emit("room-error", "La sala no existe")
            }

            socket.emit("room-data", room)
        })

        socket.on("disconnect", ()=>{
            console.log("Usuario desconectado:", socket.id)
        })

        

       


    }catch(error){
        console.log(error)
        socket.emit("room-error", "No se pudo cargar la sala")
    }
    })
}