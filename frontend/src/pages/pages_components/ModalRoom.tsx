import React, {useState} from 'react'
import { type DataRoom } from '../Room'
import '../css_components/modalR.css'

interface ModalRoomProps{
    props: DataRoom | null
}


export const ModalRoom = ({props}:ModalRoomProps)=>{
    
    


    return(<>
     <div className='modal-room-container'>
       <div className='content-message-modal'>
        <span className='modal-message'>
            {props?.player_two == null ? "Esperando al otro jugador...":""}
        </span>
       </div>
    </div>
    </>)
}