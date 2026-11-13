import Room from '../models/betting_room.model.js'

export const registerSockets = (io)=>{
    let results = []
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

            if(!room.player_one || !room.player_two){
                console.log("esperando...")
                return;
            }else{
                let game = results.find((g)=>g.roomUUID == roomUUID)
                if(!game){
                    game = {
                        roomUUID,
                        numForms: room.post.betting_questions.length,
                        players:[
                            {id: room.player_one, selections:[]},
                            {id:room.player_two, selections:[]}
                        ],
                        winner_id: null
                    }
                    results.push(game)
                }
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



    socket.on("select-option", ({roomUUID, playerId, option})=>{
        const game = results.find((g)=>g.roomUUID == roomUUID)
        if(!game) return

        const player = game.players.find((p)=>p.id == playerId)
        
        if(!player){
            return;
        }

        if(player.selections.length == game.numForms){
            console.log("Ya terminaste")
            return;
        }
        
        player.selections.push(option)
        console.log(game)
        console.log(game.players[0].selections)
        console.log(game.players[1].selections)
        let result;
        if(game.players.every((play)=>play.selections.length == game.numForms)){
            if(game.players[0].selections.every((selection)=>selection.state == true)
            && game.players[1].selections.every((selection)=>selection.state == true)){
               result = "ambos respondieron correctamente hubo un empate"
               io.to(roomUUID).emit("game-result", result)
        
            }else if(!game.players[0].selections.every((selection)=>selection.state == true)
            &&  !game.players[1].selections.every((selection)=>selection.state == true)){
                result = "No contestaron todas correctamente, hubo un empate"
                io.to(roomUUID).emit("game-result", result)

            }
            else if(game.players[0].selections.every((selection)=>selection.state == true)
            && !game.players[1].selections.every((selection)=>selection.state == true)){
                result = game.players[0].id
                game.winner_id = result
                io.to(roomUUID).emit("game-result", game)

            }
            else if(!game.players[0].selections.every((selection)=>selection.state == true)
            && game.players[1].selections.every((selection)=>selection.state == true)){
                result = game.players[1].id
                game.winner_id = result
                io.to(roomUUID).emit("game-result", game)
        
            }
            console.log(game.winner_id)
            console.log("ya estan listos los dos")
            return;
        }


    })
    })

    
}