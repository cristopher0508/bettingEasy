import React, {useState, useEffect} from 'react'
import bettingLogo from '../assets/BettingEasy_logo_FONDO_TRANSPARENTE.png';
import '../css/signup.css'
import Axios from 'axios'
import { useNavigate } from 'react-router-dom';

interface formData  {
    username : string,
    email: string,
    password: string,
    confirmPassword:string
}

export const Signup = (): React.JSX.Element=>{
    useEffect(()=>{
        localStorage.clear()
    }, [])
    const [data, setData] = useState<formData>({
        username: "",
        email: "",
        password: "",
        confirmPassword:""
    })
    const navigate = useNavigate()
    const handleInput = (e:React.ChangeEvent<HTMLInputElement>): void=>{
        setData((prevData)=>({
        ...prevData,
        [e.target.name]: e.target.value
       }))

    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        e.preventDefault()
        try{
            const cleanData: formData = {
                username: data.username.trim(),
                email: data.email.trim(),
                password: data.password.trim(),
                confirmPassword: data.confirmPassword.trim()
            }
            if(!cleanData.username || !cleanData.email || !cleanData.password
                || !cleanData.confirmPassword
            ){
                console.log("Hay datos vacios, llene por favor el formulario")
                return;
            }
            setData(cleanData)

            const response = await Axios.post("http://localhost:3000/api/user/sign-up", data)
            console.log(response.data)
            navigate("/sign-in")



        }catch(error){
            console.log(error)
        }

    } 




    return(
        <>
        <div className='sign-up-container'>
            <form action="" className='sign-up-form-user' onSubmit={handleSubmit}>
                <div className='div-logo-image'>
                    <img src={bettingLogo} alt=""  className='image-logo-signup'/>
                </div>
                <h3 className='title-sign-up'>SIGN UP</h3>
                <div className='div-label-input'>
                    <label htmlFor="">username:</label>
                    <input type="text" name="username" id="" className='signup-input'
                    onChange={handleInput} />

                    <label htmlFor="">email:</label>
                    <input type="email" name="email" id="" className='signup-input'
                    onChange={handleInput} />

                     <label htmlFor="">password:</label>
                    <input type="password" name="password" id="" className='signup-input'
                    onChange={handleInput} />

                     <label htmlFor="">confirm password:</label>
                    <input type="password" name="confirmPassword" id="" className='signup-input'
                    onChange={handleInput} />

                     <button type="submit" className='button-signup'>Submit</button>
                </div>
            </form>
        </div>
        </>
    );
}