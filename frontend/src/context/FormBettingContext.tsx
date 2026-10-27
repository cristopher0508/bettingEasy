import {createContext, useContext, useState, useEffect} from 'react';
import { type Selections } from '../pages/pages_components/Form';

export interface FormsBettings {
    betting_title: string,
    betting_images?: (File | null)[] | null,
    betting_options: Selections[],
    betting_author_id: number

}

type FormBettingContextType = {
    form: FormsBettings[],
    addToForm: (form: FormsBettings)=>void
}

type FormProviderProps = {
    children: React.ReactNode
}

const formContext = createContext<FormBettingContextType | undefined>(undefined)

export const FormProvider = ({children}: FormProviderProps)=>{
    const [form,setForm] = useState<FormsBettings[]>([])

    useEffect(()=>{
        const savedForm = localStorage.getItem("form")

        if(savedForm){
            const parsedForm = JSON.parse(savedForm);
        

        if (Array.isArray(parsedForm)) {
            setForm(parsedForm);
        } else {
            localStorage.removeItem("form");
        }
    }
    }, [])

    useEffect(()=>{
        localStorage.setItem("form", JSON.stringify(form))
    }, [form])

    const addToForm = (form: FormsBettings)=>{
        setForm((prevData)=>[
            ...prevData,
            form
        ]
        )

    }

    return (
        <formContext.Provider value={{form, addToForm}}>
            {children}
        </formContext.Provider>
    )

}

export const useForm = ()=>{
    const context = useContext(formContext)

    if(!context){
        throw new Error("useForm must be used within context")
    }

    return context
}

