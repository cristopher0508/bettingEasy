import React, {useState, useEffect} from 'react'
import '../css_components/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass,faHouse, faUpload, faUser, faBell, faCoins, faArrowRightFromBracket} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { Notification } from './ModalNotification'
import { type Profiles } from '../CreateRoom'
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
    const [searchProfiles, setSearchProfiles] = useState<Profiles[]>([])
    const [inputSearchValue, setInputSearchValue] = useState<string>("")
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

    const searchProfile = async(e: React.ChangeEvent<HTMLInputElement>):Promise<void>=>{
        try{
            const valor = e.target.value
            setInputSearchValue(valor)
            if(valor.trim() ===""){
                return;
            }
            const response = await axios.get("http://localhost:3000/api/profile/search-profile", {params:{
                bettor_name: valor
            }})
            console.log(response.data)
            setSearchProfiles(response.data)

        }catch(error){
            console.log(`hubo un error al traer los perfiles: ${error}`)
        }
    }


    return(<>
    <header className='header-content'>
        <div className='content-logo'>
            <img src={HeaderLogo} alt=""  className='logo-header'/>
        </div>
        <div className='content-search'>
            <input type="text" className='header-search' placeholder='Haz una busqueda....' value={inputSearchValue}
            onChange={searchProfile} />
           <button className='button-icon'><FontAwesomeIcon icon={faMagnifyingGlass} className='icon-search'/></button>
           {inputSearchValue && searchProfiles.length > 0? <div className='content-search-profile'>
                {searchProfiles.length > 0 ? (searchProfiles.map((profile)=>{
                    return(<>
                   <Link to={`/profile/${profile.bettor_id}`} className='link-search-profile'> 
                        <div className='content-profile-item'>
                        <img src={`http://localhost:3000/uploads/photoProfile/${profile.bettor_image}`} alt=""
                        className='image-search' />
                        <h3 className='profile-name-search'>{profile.bettor_name}</h3>
                    </div></Link>
                    </>)
                })):""}
           </div>:""}

        </div>
        <div className='content-icon'>
            <div className='icon-content'>
                <Link to={'/'} className='icon-link'><FontAwesomeIcon icon={faHouse} className='icon'/></Link>
                <p className='text-icon'>Home</p>
            </div>
            <div className='icon-content icon-notifications'>
               {unread.length > 0 ?  <span className={unread.length > 0 ? 'notifications-unreads': 'notification-unreads-none'}>{
                unread.length > 0 ? unread.length : ""}</span>: ""}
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
            <div className='icon-content'>
               <Link to={'/sign-in'}> <FontAwesomeIcon icon={faArrowRightFromBracket} className='icon'/></Link>
                <p className='text-icon'>Sign Out</p>
            </div>
        </div>
    </header>

    {isModalOpen && (
        <Notification props={notificationsData} onClose={()=>setIsModalOpen(false)}/>
    )}
    </>)

}