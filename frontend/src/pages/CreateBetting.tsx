import React, {useState, useEffect} from 'react';
import axios from 'axios'
import '../css/createbetting.css';
import { useNavigate } from 'react-router-dom';
import BettingFormLogo from '../assets/Emblema de competición y apuestas.png';
import { Header } from './pages_components/Header';
import { Form } from './pages_components/Form';

export interface FormOne {
    number: string,
    category: string
}



export const CreateBetting = ()=>{
    const navigate = useNavigate()

    useEffect(()=>{
        const datos: string | null = localStorage.getItem("bettor_profile")
        const user  = datos ? JSON.parse(datos): navigate("/sign-in")
        console.log(user)
    }, [])
    const datos: string | null = localStorage.getItem("bettor_profile")
    const user  = datos ? JSON.parse(datos): null
    const [formOne, setFormOne] = useState<FormOne>({
        number: "",
        category:""
    })
    const [formsQuestions, setFormsQuestions] = useState<React.ReactElement[]>([])
    const [contador, setContador] = useState(0)

    const handleChangeForm = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{

        setFormOne((prevData)=>({
            ...prevData,
            [e.target.name]: e.target.value
        }))

    }

    const handleContador = ()=>{
        setContador(contador + 1)
    }

    const handleButtonSubmit = ()=>{
        if(!formOne.category || !formOne.number){
            console.log("Por favor complete correctamente los campos")
            return;
        }

        if(Number(formOne.number) > 10){
            console.log("el numero de formularios no puede ser mayor a 10")
            return;
        }
        const newForms : React.ReactElement[] = []

        if(Number(formOne.number)> 0 && Number(formOne.number) < 10){
            for(let i = 0; i <= Number(formOne.number); i++){
                newForms.push(<Form formOne={formOne} onSubmit={handleContador} bettor_id={user.bettor_id} 
                 countForm={Number(formOne.number)}/>)
            }
        }
        setFormsQuestions(newForms)
        console.log(formOne)
    }
    



    return(<>
    <Header />
    <div className='betting-create-container'>
        <div className='content-two-form'>
            <div className='betting-logo-create'>
                <img src={BettingFormLogo} alt=""  className='image-create-logo'/>
            </div>
            <h3 className='betting-create-title'>Create your Questions</h3>
            <label htmlFor="" className='label-create-betting'>Seleccionar Numero de formularios:</label>
            <input type="number" name='number' className='input-number-form'
            min={"1"}
            max={"10"}
            onChange={handleChangeForm} />
            <label htmlFor="" className='label-create-betting'>Seleciona la categoria: </label>
            <select name="category" id="" className='betting-category' onChange={handleChangeForm}>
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
            <button className='button-create-forms' onClick={handleButtonSubmit}>
                create forms
            </button>
            {Number(formOne.number)  >= 1 ? (<>{formsQuestions[contador]}</>): ""}

        </div>

        
    </div>
    </>)
}
