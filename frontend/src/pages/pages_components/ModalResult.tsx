import React, {useState, useEffect} from 'react';
import { type game } from '../Room';
import { type DataRoom } from '../Room';

interface ResultProps{
    props: string | number | game,
    room?: DataRoom | null
}

interface Player {
    author_id: number,
    bettor_id: number,
    bettor_age:number,
    created_at: string,
    bettor_name: string,
    bettor_coins: number,
    bettor_image: string,
    bettor_points: number,
    bettor_description: string
}

export const ModalResult = ({props,room}:ResultProps)=>{
    const [winner, setWinner] = useState<number | Player>(0)
    const [result, setResult] = useState<string>("")
    const datos: string | null = localStorage.getItem("bettor_profile")
    const user  = datos ? JSON.parse(datos): ""
    const showResult = ()=>{
        if(typeof props !== "string" && typeof props !== "number"){
            const jugadores: Player[] =  [room?.player_one_profile, room?.player_two_profile]
            const ganador = jugadores.filter((jugador)=>jugador.bettor_id === props.winner_id)
            setWinner(ganador[0])
        }
        if(typeof props === "number"){
            setWinner(props)
            const jugadores: Player[] =  [room?.player_one_profile, room?.player_two_profile]
            const ganador = jugadores.filter((jugador)=>jugador.author_id === winner)
            setWinner(ganador[0])


        }else if(typeof props === "string"){
            setResult(props)
        }
        
        else{
            return;
        }

    }

    useEffect(()=>{
        showResult()
        console.log(props)
        console.log(winner)
    }, [])


    return(<>

    <div className='modal-room-container'>
       <div className='content-message-modal'>
        <span className='modal-message'>
           {typeof props !== "string" && typeof props !== "number" ? 
           (typeof winner !== "number" ? (winner?.bettor_id == user.bettor_id ? "Has ganado": `Ha ganado ${winner?.bettor_name}`) : winner):result 
           
           }
        </span>
       </div>
    </div>

    
    </>)

}