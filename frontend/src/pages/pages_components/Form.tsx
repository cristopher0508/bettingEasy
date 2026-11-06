import React, {useState, useRef, useEffect} from 'react';
import axios from 'axios';
import { type FormOne } from '../CreateBetting';
import { type FormsBettings } from '../../context/FormBettingContext';
import PhotoUpload from '../pages_components/assets/photo-upload.jpg';
import { useForm } from '../../context/FormBettingContext';
import { useNavigate } from 'react-router-dom';
import '../css_components/form.css'

interface dataForm {
    dataFormOne?: FormOne,
    dataForm?: FormsBettings[] | null | undefined

}

export interface Selections {
    selection: string,
    state: boolean
}

interface FormProps {
    formOne?: FormOne,
    onSubmit: ()=> void,
    bettor_id : number, 
    countForm:number
}



export const Form = ({formOne,onSubmit, bettor_id,  countForm}:FormProps)=>{
    const {form, addToForm} = useForm()

    useEffect(()=>{
        console.log(formOne)
        console.log(`${form.length} / ${countForm}`)
    }, [])
    const navigate = useNavigate()
    const [data, setData] = useState<dataForm>({
        dataFormOne: formOne,
        dataForm: null
    })

    const [dataForm, setDataForm] = useState<FormsBettings>()



    const [numImages, setNumImages] = useState<number | string>()
    const [visibleImage, setVisibleImage] = useState<boolean>(false)
    const [inputSelectOption, setInputSelectOption] = useState<string>("")
    const [selections, setSelections] = useState<Selections[]>([])
    const [title, setTitle] = useState<string>("")

    const [imagenes, setImagenes] = useState<(File | null)[]>([]);

    const referencias = useRef<(HTMLInputElement | null)[]>([]);

    

    const handleChangeImages = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setNumImages(Number(e.target.value))
        

    }

    const handleButtonImages = ()=>{
        setVisibleImage(true)
        console.log(numImages)
    }


    const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
    }

    const handleSubmitNext = async():Promise<void> =>{
        const everyFalse = selections.every((selection)=>selection.state == false)
        if(everyFalse){
            console.log("Tienes todas las eleciones falses, pon una verdadera")
            return;  
        }
        onSubmit()
    
        const newDataForm: FormsBettings ={
            betting_title: title,
            betting_images:imagenes,
            betting_options: selections,
            betting_author_id: bettor_id

        } 

        const updatedForm = [...form, newDataForm]
        setDataForm(newDataForm)
        addToForm(newDataForm)
        setSelections([])
        setTitle("")
        setImagenes([])
        setNumImages("")
        console.log(form)
        console.log(`${form.length} / ${countForm}`) 
        console.log(updatedForm)
        

        if(updatedForm.length == countForm){
            console.log("Ya esta todos los formularios completados")
              const payload = new FormData();

            payload.append(
                "dataFormOne",
                JSON.stringify(formOne)
            );

            payload.append(
                "dataForm",
                JSON.stringify(
                    updatedForm.map(({ betting_images, ...rest }) => rest)
                )
            );

            updatedForm.forEach((item, index) => {
                item.betting_images?.forEach((file) => {
                    if (file) {
                        payload.append(
                            `images_${index}`,
                            file
                        );
                    }
                });
            });
            
            try{
                const response = await axios.post("http://localhost:3000/api/betting/create-betting", payload
                    
                 )
                console.log(response.data)
                navigate('/')


            }catch(error){
                console.log("Error :" + error)
            }
        }
    }

    const handleInputFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImagenes(prev => {
        const updatedImages = [...prev];
        updatedImages[index] = file;

        return updatedImages;
    });
   };

    const handleImage = (index: number) => {
    referencias.current[index]?.click();
    };

    const handleChangeOptions = (e: React.ChangeEvent<HTMLInputElement>)=>{
        
        setInputSelectOption(e.target.value)
    }

    const insertToSelection = ()=>{
        if(!inputSelectOption || inputSelectOption === ""){
            console.log("la opcion no puede estar vacia")
            return;
        }
        const newSelection  = {
            selection: inputSelectOption,
            state: false
            
        }
        setSelections(prevData=>[...prevData, newSelection])
        setInputSelectOption("")

        console.log(selections)
    }
    
    return(<>
    <div className='div-form-container'>
        <form action="" className='form-questions' onSubmit={handleSubmit}>
            <label htmlFor="" >Titulo:</label>
            <input type="text" name="betting_title" id="" className='form-input-title' onChange={(e)=>{setTitle(e.target.value)}}
            value={title} />
            <div className = "div-num-images-create">
                <div className='content-label-input-images'>
                <label htmlFor="" className='label-input-images'>Crear Numero de imagenes:</label>
                <input type="number" name="" id="" className='input-num-images'onChange={handleChangeImages}
                value={numImages} />
                <button className='button-images-create' onClick={handleButtonImages}>crear imagenes</button>
                </div>
            <div className='content-images-form'>
             {visibleImage && Number(numImages) > 0? Array.from({length: Number(numImages)}).map((_, index)=>(
                <div className='content-image-item'>
                    <img src={ imagenes[index]
                        ? URL.createObjectURL(imagenes[index]!)
                        : PhotoUpload} alt="" className='image-form'
                        onClick={()=> handleImage(index)} />

                    <input
                type="file"
                accept="image/*"
                ref={element => {
                    referencias.current[index] = element;
                }}
                onChange={e => handleInputFile(e, index)}
                hidden
               />
                </div> 
             )) : "" }
            </div>
             <div className='content-selections'>
                <span className='span-content-selections'>
                    { selections.length > 0 ? selections.map((selection)=>{
                        return(<>
                        <button className={selection.state == false ? "button-selection-false":
                            "button-selection-true"}
                            onClick={()=>setSelections((prevData)=>prevData.map((nselection)=>{
                                return nselection.selection === selection.selection ? {...nselection, state :true}: nselection
                            }))}
                            >{selection.selection}</button>
                        </>)
                    }):"" }
                </span>
                <div className='content-input-selection'>
                    <input type="text" name="" id="" className='input-selection' onChange={handleChangeOptions}
                     value={inputSelectOption} />
                    <button type="button" className='button-create-selection' onClick={insertToSelection}>create options</button>
                </div>
             </div>

             {selections.length > 0 ? (
                <div className='div-content-button-submit'>
                    <button className='button-back'>Back</button>
                    <button type="submit" className='button-next' onClick={handleSubmitNext}>Next</button>
                
            </div>
            ): ""}

            </div>

            


        </form>
    </div>
    
    </>)

}