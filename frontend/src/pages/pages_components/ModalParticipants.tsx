import React from 'react'
import '../css_components/modalP.css'
import { type Participants } from './Posts'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'

interface ModalProps{
    props: Participants[],
    onClose: ()=> void
}

export const ModalParticipants = ({props, onClose}: ModalProps)=>{
    return(<>
    <div className='modal-container-participants'>
        <div className='content-participants'>
            <div className='div-content-title'>
                <h3 className='title-participants'>Participants</h3>
                <FontAwesomeIcon icon={faXmark} className='icon-mark' onClick={onClose}/>
            </div>
            <div className='container-participants'>
                {props.map((participant)=>{
                    return(<>
                    <div className='participant-content' key={participant.participant_id}>
                        <img src={`http://localhost:3000/uploads/photoProfile/${participant.bettor_image}`} alt="" className='participant-image' />
                        <h4 className='participant-name'>{participant.bettor_name}</h4>
                    </div>
                    </>)
                })}
            </div>
        </div>
    </div>
    
    </>)
}