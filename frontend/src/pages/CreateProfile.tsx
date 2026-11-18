import React, {useState, useEffect} from 'react'
import Axios from 'axios'
import ProfileLogo from '../assets/betting_profile_logo.png'
import { useNavigate, Link } from 'react-router-dom'
import '../css/createprofile.css'

interface userDatos {
    user_id: Number,
    username:String,
    email:String,
    password:String,
    created_at:String
}


interface DataProfile {
    name: string,
    description:string,
    age: string,
    image? : File | null,
    author?: Number 
}

export const CreateProfile = ()=>{
    const datos: string | null = localStorage.getItem("user")
    const user : userDatos = datos ? JSON.parse(datos): null
    const navigate = useNavigate()

    
    useEffect(()=>{
            const datos: string | null = localStorage.getItem("user")
            const user : userDatos = datos ? JSON.parse(datos): null
            console.log(user)
            
        }, [])

        const [data, setData] = useState<DataProfile>({
        name: "",
        description:"",
        age: "",
        image: null,
        author: user.user_id || 0
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement> |React.ChangeEvent<HTMLTextAreaElement>):void=>{
       setData((prevData)=>({
        ...prevData,
        [e.target.name]: e.target.value
       }))
    
        
    }

    const handleFileChange =(e: React.ChangeEvent<HTMLInputElement>):void=>{
        const files = e.target.files?.[0]??null
        setData((prevData)=>({
            ...prevData,
            image: files
        }))
    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        e.preventDefault()

        try{
            const form = new FormData();
            form.append("name", data.name.trim())
            form.append("description", data.description.trim())
            form.append("age", data.age.trim())
            form.append("author", String(data.author))
            if(data.image){
                form.append("image", data.image)
            }

            const response = await Axios.post("http://localhost:3000/api/profile/create-profile", form,
                {headers:{'Content-Type': 'multipart/form-data'}}
            )
            localStorage.setItem("bettor_profile", JSON.stringify(response.data))
            navigate("/")
            console.log(response.data)

        }catch(error){
            console.log(error);
            return;
        }

    }



    return(
        <>
        <div className='form-profile-container'>
            <form action="" className='form-profile' onSubmit={handleSubmit}>
                <div className='form-profile-div-logo'>
                    <img src={ProfileLogo} alt=""  className='profile-logo'/>
                </div>
                <h3 className='form-profile-title'>
                    Create your profile
                </h3>
                <div className='div-content-inputs'>
                    <label htmlFor="">name:</label>
                    <input type="text" name="name" id="" className='input-profile'
                    onChange={handleChange}/>

                    <label htmlFor="">Description:</label>
                    <textarea name="description" id="" className='textarea-profile'
                    onChange={handleChange}></textarea>

                    <label htmlFor="">Edad:</label>
                    <input type="number" name="age" id="" className='input-profile'
                    onChange={handleChange}/>

                    <label htmlFor="">Imagen:</label>
                    <input type="file" accept='image/*' name="image" id="" 
                    onChange={handleFileChange}/>

                    
 
                    <button type="submit" className='button-profile'>Create</button>
                </div>
            </form>

        </div>
        </>
    )
}