import React, {useState,useEffect} from 'react';
import { type Notifications } from './Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import '../css_components/modal.css'

interface NotificationsProps{
    props: Notifications[],
    onClose: ()=> void
}


export const Notification = ({props, onClose}: NotificationsProps)=>{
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
                    </div>
                    </>)
                })}
            </div>
        </div>
    </div>
    </>)

}