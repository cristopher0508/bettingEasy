import React, {useState,useEffect} from 'react';
import { type Notifications } from './Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import '../css_components/modal.css'

interface NotificationsProps{
    props: Notifications[],
    onClose: ()=> void
}

interface DataUpdateRoom {
    player_two: number,
    room_uuid:string
}


export const Notification = ({props, onClose}: NotificationsProps)=>{
    const [dataUpdate, setDataUpdate] = useState<DataUpdateRoom>()
    const navigate = useNavigate()
     const datos: string | null = localStorage.getItem("bettor_profile")
     const user  = datos ? JSON.parse(datos): ""

    const acceptIntoRoom = async(notification: Notifications):Promise<void>=>{

        const newPlayer_two: DataUpdateRoom = {
            player_two: notification.betting_notification_recipient,
            room_uuid: notification.room_uuid,
        }

        setDataUpdate(newPlayer_two)

        const response = await axios.put("http://localhost:3000/api/room/update-room", newPlayer_two)
        console.log(response.data)
        navigate(`/room/${notification.room_uuid}`)
    }

    useEffect(()=>{
        console.log(props)
        const updateNotifications = async():Promise<void>=>{
            const response = await axios.put(`http://localhost:3000/api/notifications/update-notifications/${user.bettor_id}`)
            console.log(response.data)
        }
        updateNotifications()
    }, [])
    return(<>
    <div className='modal-container'>
        <div className='notifications-content'>
            <div className='content-title-icon'>
                <h3 className='notification-title'>Notifications</h3>
                <FontAwesomeIcon icon={faXmark} className='icon-x' onClick={onClose}/>
            </div>
            <div className='content-notifications'>
                {props.map((notification)=>{
                    return(<>
                    <div className='notification-content'>
                        <img src={`http://localhost:3000/uploads/photoProfile/${notification.bettor_image}`} alt=""
                        className='notification-bettor-image' />
                        <h4 className='notification-bettor-name'>{notification.bettor_name}</h4>
                        <p className='notification-message'>{notification.betting_notification_message}</p>
                      {notification.betting_notification_type == 2  ? <div className='content-button-room'>
                            <button className='button-accept' onClick={()=>{acceptIntoRoom(notification)}}>
                                accept
                            </button>
                        </div>: ""}
                    </div>
                    </>)
                })}
            </div>
        </div>
    </div>
    </>)

}