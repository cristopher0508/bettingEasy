import React, {useState, useEffect} from 'react';
import axios from 'axios'
import { Header } from './pages_components/Header';
import { Post } from './pages_components/Posts';
import { useNavigate } from 'react-router-dom';
import '../css/home.css'

export interface DataPost {
    betting_category:string,
    betting_points: number,
    betting_post_author_id:number,
    betting_post_id: number,
    betting_questions: any[],
    bettor_image: string,
    bettor_name: string,
    created_at:string
}



export const Home = ()=>{
    const [data, setData] = useState<DataPost[]>([])
    const navigate = useNavigate()
    useEffect(()=>{
        const bettorExists = localStorage.getItem("bettor_profile")
        if(bettorExists == null){
            navigate("/sign-in")
        }else{
            console.log("hay un usuario")
        }
        const bringPosts = async():Promise<void>=>{
            const response = await axios.get("http://localhost:3000/api/betting/allposts")
            setData(response.data)
        }
        bringPosts()
    }, [])

    return(<>
    <Header />
    <div className='post-container'>
        {data.map((datos:DataPost)=>{
            return(<>
            <Post props={datos} key={datos.betting_post_id}/>
            </>)
        })}
    </div>
    </>)
}