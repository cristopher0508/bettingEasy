import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Header } from './pages_components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCoins } from '@fortawesome/free-solid-svg-icons'
import { Post } from './pages_components/Posts'
import '../css/profile.css'

interface DataProfilePosts{
    author_id:number,
    betting_category:string,
    betting_points: number,
    betting_post_author_id:number,
    betting_post_id: number,
    betting_questions: any[],
    bettor_image: string,
    bettor_name: string,
    bettor_description:string,
    bettor_points: number,
    bettor_coins: number,
    bettor_age: number,
    created_at:string
}


export const Profile = ():React.JSX.Element=>{
    const [data, setData]=useState<DataProfilePosts[]>([])
    const {id} = useParams()
    useEffect(()=>{
        const bringProfile = async():Promise<void>=>{
            const response = await axios.get(`http://localhost:3000/api/profile/profile/${id}`)
            console.log(response.data)
            setData(response.data)
        }
        bringProfile()


    }, [id])
    return(<>
    <Header />
    {data.length > 0 ?(<div className='container-profile'>
        <div className='content-info-profile'>
         <div className='content-image'>
           <img src={`http://localhost:3000/uploads/photoProfile/${data[0].bettor_image}`} alt="" className='profile-image'/>
         </div>
         <div className='content-text-info'>
            <h3 className='profile-bettor-name'>{data[0].bettor_name}</h3>
            <div className='content-info-data'>
                <div className='content-data'>
                    {data.length}
                    <p className='content-text-data'>total posts</p>

                </div>
                <div className='content-data'>
                    {data[0].bettor_points}
                    <p className='content-text-data'>Points</p>
                </div>
                <div className='content-data'>
                    <FontAwesomeIcon icon={faCoins} className='coins-logo-profile'/>
                    <p className='content-text-data'>{data[0].bettor_coins}  Coins</p>
                </div>
            </div>
         </div>
         

        </div>
         <div className="content-posts-profile">
            {data.some((post)=>post.betting_category == null || post.betting_questions == null) ? "No hay publicaciones":   data.map((post)=>{
                return(<>
                <Post props={post}/>
                </>)
            })}

        </div>
        
        
    </div>) : ""}
    
    </>)

}