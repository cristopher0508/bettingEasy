import React, {useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import photoLogo from '../assets/Creación de apuesta con VS y monedas.png'
import { Header } from './pages_components/Header';
import '../css/createroom.css'

interface RolElections {
    category: string,
    rol: string,
    coins_wagered:string

}



export interface Profiles {
    bettor_id: number,
    bettor_image: string,
    bettor_name: string
}

interface DataToCreateRoom{
    rol: string,
    category: string,
    coins_wagered:string,
    players: Profiles[],
    anfitrion_id: number
}

export const CreateRoom = ():React.JSX.Element=>{
    const [inputProfileTwo, setInputProfileTwo] = useState<string>("")
    const [inputProfileOne, setInputProfileOne] = useState<string>("")
    const [profiletwo, setProfileTwo] = useState<Profiles[]>([])
    const [profileone, setProfileOne] = useState<Profiles[]>([])
    const [players, setPlayers] = useState<Profiles[]>([])

    const [statusButton, setStatusButton] = useState<boolean>(true)
    const [rol, setRol] = useState<RolElections>({
        category:"",
        rol:"",
        coins_wagered:""
    })
    const navigate = useNavigate()
    const datos: string | null = localStorage.getItem("bettor_profile")
    const user  = datos ? JSON.parse(datos): null
    useEffect(()=>{
        const bettorExists = localStorage.getItem("bettor_profile")
        if(bettorExists == null){
            navigate("/sign-in")
        }else{
            console.log("hay un usuario")
        }
    }, [])

    const handleSelectRol = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{
        setRol((prevData)=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))

    }

    const bringProfile = async(e: React.ChangeEvent<HTMLInputElement>): Promise<void>=>{
        
        
        try{
            if(e.target.name == "player_two"){
            const valor = e.target.value;
            setInputProfileTwo(valor)
            const response = await axios.get("http://localhost:3000/api/profile/search-profile",{params: {bettor_name:valor}})
            console.log(response.data)
            setProfileTwo(response.data)
            }
            else if(e.target.name == "player_one"){
                const valor = e.target.value
                setInputProfileOne(valor)
                const response = await axios.get("http://localhost:3000/api/profile/search-profile",{params: {bettor_name:valor}})
                console.log(response.data)
                setProfileOne(response.data)

            }

        }catch(error){
            console.log(`Hubo un error al encontrar perfil: ${error}`)
        }

    }

    const handleInputTwo = (profile:Profiles)=>{
        setInputProfileTwo(profile.bettor_name)
        setPlayers((prevData)=>[...prevData, profile])
        setProfileTwo([])
    }

    const handleInputOne = (profile:Profiles)=>{
        setInputProfileOne(profile.bettor_name)
        setPlayers((prevData)=>[...prevData, profile])
        setProfileOne([])
    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        try{
        e.preventDefault()
        const newRoom : DataToCreateRoom = {
            rol: rol.rol,
            category: rol.category,
            coins_wagered: rol.coins_wagered,
            players:players,
            anfitrion_id: user.bettor_id
        }

        const response = await axios.post("http://localhost:3000/api/room/create-room", newRoom)
        console.log(response.data)
        navigate(`/room/${response.data}`)
        console.log(newRoom)
    }catch(error){
        console.log(`Hubo un error al crear la sala : ${error}`)
    }

    }



    return(<>
    <Header />
    <div className='create-room-container'>
        <form action="" className='form-create-room' onSubmit={handleSubmit}>
            <div className='div-image-logo'>
                <img src={photoLogo} alt=""  className='image-logo'/>
            </div>
            <h3 className='room-create-title'>Create a room to play with your friends</h3>
            <div className='content-questions-room'>
            <label htmlFor="" className='label-room-betting'>Seleciona la categoria: </label>
            <select name="category" id="" className='betting-category' onChange={handleSelectRol}>
                <option value="">Selecciona la Categoria</option>
                <option value="Deportes">Deportes</option>
                <option value="Historia y Cultura general">Historia Y Cultura general</option>
                <option value="Matematicas y Fisica">Matematicas y Fisica</option>
                <option value="Musica">Musica</option>
                <option value="Literatura">Literatura</option>
                <option value="Ciencias">Ciencias</option>
                <option value="Religion">Religion</option>
                <option value="Otros">Otros</option>
            </select>
            <label htmlFor="" className='label-room-betting'>Seleciona el rol: </label>
            <select name="rol" id="" className='betting-category' onChange={handleSelectRol}>
                <option value="">Selecciona el rol</option>
                <option value="Anfitrion">Anfitrion</option>
                <option value="Participante">Participante</option>
            </select>
            <label htmlFor="" className='label-room-betting'>Seleciona la cantidad a apostar: </label>
            <input type="number" name="coins_wagered" id="" className='betting-category input-number' onChange={handleSelectRol} />
           {rol.category && rol.rol && rol.coins_wagered ? <div className='container-inputs-users'>

            {rol.rol == "Anfitrion" ? (<>
            <div className='content-input-player-two'>
               <label htmlFor="" className='label-player'>Player One</label>
                <input type="text" name='player_one'  className='input-player' 
                onChange={bringProfile} value={inputProfileOne}/>
                {profileone.length > 0 ? profileone.map((profile)=>{
                    return(<>
                    <div className='content-users-player' onClick={()=>{handleInputOne(profile)}}>
                        <img src={`http://localhost:3000/uploads/photoProfile/${profile.bettor_image}`} alt="" className='img-player' />
                        <h4 className='name-player'>{profile.bettor_name}</h4>

                    </div>
                        </>)
                  }): ""}
                
                </div>
                
                </>) : ""}
            
                
                 <div className='content-input-player-two' >
                <label htmlFor="" className='label-player'>Player Two</label>
                <input type="text" name='player_two'  className='input-player' onChange={bringProfile}
                value={inputProfileTwo} 
                />
                <div className='users-content-player'>
                  {profiletwo.length > 0 ? profiletwo.map((profile)=>{
                    return(<>
                    <div className='content-users-player' onClick={()=>{handleInputTwo(profile)}}>
                        <img src={`http://localhost:3000/uploads/photoProfile/${profile.bettor_image}`} alt="" className='img-player' />
                        <h4 className='name-player'>{profile.bettor_name}</h4>

                    </div>
                        </>)
                  }): ""}
                </div>
                </div>


            </div>: ""}
            <button type='submit' className='button-invite' disabled={(rol.rol == "Anfitrion" 
            && !inputProfileOne || !inputProfileTwo) || (rol.rol == "Participante" && !inputProfileTwo)

            }>Invite</button>
            </div>
          
        </form>
    </div>
    </>)
}