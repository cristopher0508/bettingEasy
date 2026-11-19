import { useEffect, useState } from "react"
import { type DataPost } from "../Home"
import { type Selections } from "./Form"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight, faUsers } from "@fortawesome/free-solid-svg-icons"
import { ModalParticipants } from "./ModalParticipants"
import { Link } from "react-router-dom"
import axios from 'axios'
import '../css_components/post.css'

interface PropsData {
    props:DataPost
}

interface selectionedOptions {
    selection: string,
    state: boolean,
    betting_title_id:string

}

interface dataParticipant {
    participant_id: number,
    betting_post_id: number,
    betting_owner_post_id: number,
    betting_result: string
}

export interface Participants {
    betting_owner_post_id:number,
    betting_post_id:number,
    betting_result:string,
    bettor_id:number,
    bettor_image:string,
    bettor_name:string,
    bettor_participant_id:number,
    created_at:string,
    participant_id:number
}

export const Post = ({props}:PropsData | any)=>{
    useEffect(()=>{
        console.log(props)
         const getParticipants = async():Promise<void>=>{
            try{
            const response = await axios.get(`http://localhost:3000/api/participant/getParticipants-by-post/${props.betting_post_id}`)
            console.log(response.data)
            setParticipants(response.data)
            }catch(error){
                console.log(error)
            }
         }
         getParticipants()
        
    }, [])
    const [numForms, setNumForms] = useState<number>(0)
    const [numImages, setNumImages] = useState<number>(0)
    const [selectioned, setSelectioned] = useState<selectionedOptions[]>([])
    const [points, setPoints] = useState<number>(props.betting_points)
    const [start, setStart] = useState<boolean>(false)
    const [buttonsDisabled, setButtonsDisabled] = useState<boolean>(false)
    const [modalPaticipant, setModalParticipant] = useState<boolean>(false)
    const [participants, setParticipants] = useState<Participants[]>([])
    const datos: string | null = localStorage.getItem("bettor_profile")
    const user  = datos ? JSON.parse(datos): null
    

    const nextImages = ():void=>{
        console.log("siguiente")
        setNumImages((prev:number):number=>{
            const next = prev + 1
            if(next === props.betting_questions[numForms].betting_images.length){
                return 0;
            }
            return next;
        })
    }

    const backImages = ():void=>{
        setNumImages((prev:number):number=>{
            const next = prev - 1
            if(next === 0){
                return props.betting_questions[numForms].betting_images.length-1;
            }
            return next;
        })
        

    }

    const Start = ()=>{
        setStart(true)
    }

    

    const backPage = ():void=>{
        setSelectioned([])
        setNumForms(0)
        setStart(false)
        alert("Has cancelado este quiz")
    }

    const selectionOptions = async(option:selectionedOptions):Promise<void> =>{
        console.log("selecionado")
        if(start == false){
            console.log("Pulsa start para poder empezar")
            return;

        }
        const newOption:selectionedOptions = {
            selection: option.selection,
            state: option.state,
            betting_title_id: props.betting_questions[numForms].betting_title

            
        }
        setSelectioned((prevData)=>[...prevData, newOption])
        const exists = selectioned.some((selection)=>selection.selection == option.selection)
        if(exists){
            setButtonsDisabled(true)
        }

        setNumForms((prevForm:number):number=>{
            const next = prevForm + 1
            if(next === props.betting_questions.length){
                return props.betting_questions.length-1;
            }
            return next
        })

        if(numForms === props.betting_questions.length-1){
            console.log(selectioned)
            const everyTrue = selectioned.every((selection)=>selection.state == true)
            const newParticipant:dataParticipant ={
                participant_id: user.bettor_id,
                betting_post_id: props.betting_post_id,
                betting_owner_post_id: props.betting_post_author_id,
                betting_result: everyTrue ? "won": "lost"
            }
            const response = await axios.post("http://localhost:3000/api/participant/create-participant", newParticipant)
            console.log(response.data)
            if(everyTrue){
                console.log("has ganado")
            }else{
                alert("Has perdido")
            }
        }












    }
    return(<>
    {modalPaticipant && (<ModalParticipants props={participants} onClose={()=>setModalParticipant(false)}/>)}
    <div className="post-content">
        <div className="content-img-name-points">
            <img src={`http://localhost:3000/uploads/photoProfile/${props.bettor_image}`} alt=""  className="bettor-image"/>
           <Link to={`/profile/${props.betting_post_author_id}`} className="link-name"><h4 className="bettor_name">{props.bettor_name}</h4></Link>
            <div className="content-icon-point">
                <FontAwesomeIcon icon={faUsers} className="icon-users" onClick={()=>{setModalParticipant(true)}}/>
                <span className="post_point">Points:{props.betting_points}</span>
            </div>
            
        </div>
        <h3 className="betting_title">
            {props.betting_questions[numForms].betting_title}
        </h3>

        <div className="content-images-posts">
            <button className="button-left"><FontAwesomeIcon icon={faChevronLeft} className="icon-left" onClick={backImages} /></button>
            <button className="button-right"><FontAwesomeIcon icon={faChevronRight} className="icon-right"onClick={nextImages}/></button>
            <img src={`http://localhost:3000/uploads/imagesposts/${props.betting_questions[numForms].betting_images[numImages]}`} 
        
            alt=""  className="image-post"/>
        </div>
          {user.bettor_id !== props.betting_post_author_id ? (<>
          <div className="selections-content">
            {props.betting_questions[numForms].betting_options.map((option:any)=>{
                return(<>
                <button className="options" disabled={selectioned.some((selection)=>{
                    if(selection.selection == option.selection && selection.betting_title_id == props.betting_questions[numForms].betting_title){
                        return true
                    }
                    
                })}
                onClick={()=>selectionOptions(option)}>{option.selection}</button>
                </>)
            })}
        </div>

        <div className="content-submit">
            <button className="button-detras"  onClick={backPage}>Cancel</button>
            <button className="button-siguiente" disabled={start 
            || participants.some((participant)=>participant.participant_id === user.bettor_id)
            } onClick={Start}>Start</button>
        </div>


        </>): ""} 
    </div>
    </>)

}