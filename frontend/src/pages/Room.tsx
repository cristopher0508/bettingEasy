import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { ModalRoom } from './pages_components/ModalRoom.tsx'
import { Header } from './pages_components/Header.tsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight} from "@fortawesome/free-solid-svg-icons"
import {socket} from '../socket.ts'
import '../css/room.css'
export interface DataRoom{
    room_id: number,
    room_uuid: string,
    player_one: number,
    player_two: number | null,
    post_id: number,
    anfitrion_id: number,
    winner_id: number | null,
    status: string,
    created_at :any,
    started_at: null | string,
    finished_at : null | string,
    betting_room_category: string,
    post: any,
    player_one_profile: any | null,
    player_two_profile: any | null


}

export const Room = ()=>{
    const {uuid} = useParams()
    const [room, setRoom] = useState<DataRoom | null>(null)
    const [numImages, setNumImages] = useState<number>(0)
    const [numForms, setNumForms] = useState<number>(0)

    const nextImages = ():void=>{
        console.log("siguiente")
        setNumImages((prev:number):number=>{
            const next = prev + 1
            if(next === room?.post.betting_questions[numForms].betting_images.length){
                return 0;
            }
            return next;
        })
    }

    const backImages = ():void=>{
        setNumImages((prev:number):number=>{
            const next = prev - 1
            if(next === 0){
                return room?.post.betting_questions[numForms].betting_images.length-1;
            }
            return next;
        })
        

    }

    useEffect(()=>{
        if(!uuid) return;
        const datos: string | null = localStorage.getItem("bettor_profile")
        const user  = datos ? JSON.parse(datos): ""
        

        
        socket.on("room-data", (data:DataRoom)=>{
            console.log(data)
            setRoom(data)})
        socket.on("room-error", (error)=>console.log(error))
        socket.connect()
        socket.emit("join-room", uuid)
        return ()=>{
            socket.off("room-data")
            socket.disconnect()
        }
    }, [uuid])

    return (<>
    <Header />
    {room?.player_two == null && (<ModalRoom props={room}/>)}
    <div className='container-room'>
        <div className='content-room-players'>
            <div className='content-player-one'>
                    <img src={`http://localhost:3000/uploads/photoProfile/${room?.player_one_profile.bettor_image}`} alt="" className='player-image'/>
                    <h3 className='player-name'>{room?.player_one_profile.bettor_name}</h3>
                
            </div>
            <div className='content-versus'>
                <h2 className="text-versus">VS</h2>
            </div>
            <div className='content-player-two'>
                    <img src={`http://localhost:3000/uploads/photoProfile/${room?.player_two_profile?.bettor_image}`} alt="" className='player-image'/>
                    <h3 className='player-name'>{room?.player_two_profile?.bettor_name}</h3>
                
            </div>
        
        </div>

        <div className='post-container-room'>
            <div className='post-content'>
                <div className='content-category'>
                    <h3 className='text-category'>{room?.betting_room_category}</h3>
                </div>
                <h2 className='betting_title'>{room?.post.betting_questions[numForms].betting_title}</h2>
                <div className='content-images-posts'>
                    <button className="button-left"><FontAwesomeIcon icon={faChevronLeft} className="icon-left" onClick={backImages} /></button>
                    <button className="button-right"><FontAwesomeIcon icon={faChevronRight} className="icon-right" onClick={nextImages}/></button>
                    <img src={`http://localhost:3000/uploads/imagesposts/${room?.post.betting_questions[numForms].betting_images[numImages]}`} alt="" 
                    className='image-post'
                            
                     />
                </div>

                <div className="selections-content">
                 {room?.post.betting_questions[numForms].betting_options.map((option:any)=>{
                return(<>
                <button className="options">{option.selection}</button>
                </>)
                })}
               </div>

               <div className="content-submit">
              <button className="button-detras"  >Cancel</button>
              <button className="button-siguiente" >Start</button>
        </div>

            </div>
        </div>


    </div>
    </>)
}