import React, {useState, useEffect} from 'react'
import '../css_components/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass,faHouse, faUpload, faUser, faBell, faCoins} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { Notification } from './ModalNotification'
import axios from 'axios'
import HeaderLogo from './assets/BettingEasy_logo_FONDO_TRANSPARENTE.png'

export interface Notifications {
    betting_notification_id:number,
    betting_notification_is_read:boolean,
    betting_notification_message:string,
    betting_notification_post_id:number,
    betting_notification_recipient:number,
    betting_notification_sender: number,
    betting_notification_type: number,
    bettor_id:number,
    bettor_image:string,
    bettor_name:string,
    created_at:string ,
    room_uuid:string
}

export const Header = ()=>{
    const datos: string | null = localStorage.getItem("bettor_profile")
    const user  = datos ? JSON.parse(datos): null
    const [notificationsData, setNotificationsData] = useState<Notifications[]>([])
    const [unread, setUnread] = useState<Notifications[]>([])
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    useEffect(()=>{
        const getNotifications = async():Promise<void>=>{
            try{
                const response = await axios.get(`http://localhost:3000/api/notifications/get-notifications/${user.bettor_id}`)
                console.log(response.data)
                setNotificationsData(response.data)
                const unreads = response.data.filter((notification:Notifications)=>notification.betting_notification_is_read == false)
                setUnread(unreads)

            }catch(error){
                console.log(`Hubo un error: ${error}`)
            }
        }
        getNotifications()
    },[])


    return(<>
    <header className='header-content'>
        <div className='content-logo'>
            <img src={HeaderLogo} alt=""  className='logo-header'/>
        </div>
        <div className='content-search'>
            <input type="text" className='header-search' placeholder='Haz una busqueda....' />
           <button className='button-icon'><FontAwesomeIcon icon={faMagnifyingGlass} className='icon-search'/></button>

        </div>
        <div className='content-icon'>
            <div className='icon-content'>
                <Link to={'/'} className='icon-link'><FontAwesomeIcon icon={faHouse} className='icon'/></Link>
                <p className='text-icon'>Home</p>
            </div>
            <div className='icon-content icon-notifications'>
                 <span className={unread.length > 0 ? 'notifications-unreads': 'notification-unreads-none'}>{
                unread.length > 0 ? unread.length : ""}</span>
                <FontAwesomeIcon icon={faBell} className='icon' onClick={()=>{setIsModalOpen(true)}}/>
                <p className='text-icon'>Notifications</p>
            </div>
            <div className='icon-content'>
                <Link to={'/create-betting'} className='icon-link'><FontAwesomeIcon icon={faUpload} className='icon'/></Link>
                <p className='text-icon'>Upload</p>
            </div>
            <div className='icon-content icon-profile'>
             <Link to={`/profile/${user.bettor_id}`} className='icon-link'><FontAwesomeIcon icon={faUser} className='icon'/>
                <p className='text-icon text-icon-profile'>Profile</p></Link>
            </div>
            <div className='icon-content'>
               <Link to={'/create-room'}> <FontAwesomeIcon icon={faCoins} className='icon'/></Link>
                <p className='text-icon'>Betting</p>
            </div>
        </div>
    </header>

    {isModalOpen && (
        <Notification props={notificationsData} onClose={()=>setIsModalOpen(false)}/>
    )}
    </>)

}