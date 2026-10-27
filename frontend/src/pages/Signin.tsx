import React, { useState, useEffect} from 'react'
import Axios from 'axios'
import bettingLogo from '../assets/BettingEasy_logo_FONDO_TRANSPARENTE.png'
import '../css/signin.css'
import { Link, useNavigate } from 'react-router-dom'


interface DataSignin{
    email: string,
    password: string
}

export const Signin = ():React.JSX.Element =>{
    useEffect(()=>{
        localStorage.clear()
    }, [])
    const [data, setData] = useState<DataSignin>({email:"", password:""})
    const navigate = useNavigate()


    const handleInput = (e:React.ChangeEvent<HTMLInputElement>): void=>{
        setData((prevData)=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))
    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        e.preventDefault()

        try{
            const trimedEmail = data.email.trim()
            const trimedPassword = data.password.trim()

            const cleanData : DataSignin = {
                email: trimedEmail,
                password: trimedPassword
            }
            setData(cleanData)

            const response = await Axios.post("http://localhost:3000/api/user/sign-in", data)
            console.log(response.data)
            if(response.data.itsProfile == true){
                localStorage.setItem("bettor_profile", JSON.stringify(response.data.bettor))
                navigate("/create-betting")
            }else{
            localStorage.setItem("user", JSON.stringify(response.data))    
            navigate('/create-profile')
            }
            
        }catch(error){
            console.log(error)
        }
    }
    return(<>
    <div className='signin-container'>
      <form className='signin-form-container' onSubmit={handleSubmit}>
        <div className='signin-container-logo'>
            <img src={bettingLogo} alt=""  className='image-logo-signin'/>
        </div>
        <h3 className='signin-title'>Iniciar Sesion</h3>
        <p className='signin-welcome-text'>Entra bettingEasy y pon aprueba tu intuicion. ¿Quien crees que ganara?</p>
        <div className='div-label-inputs-signin'>
         <label htmlFor="">correo electronico:</label>
         <input type="email" name="email" id="" className='signin-input'
         onChange={handleInput}/>
         <label htmlFor="">contraseña:</label>
         <input type="password" name="password" id="" className='signin-input'
         onChange={handleInput}/>
         <button type="submit" className='signin-button'>
            Iniciar Sesion
         </button>
          <p className='signin-text-signup'>
            ¿no tienes una cuenta?
        </p>
        <Link to={"/sign-up"}><button className='signin-signup-button'>
            Crear Cuenta
        </button></Link>
        </div>
       
      </form>
    </div>
    </>)
}