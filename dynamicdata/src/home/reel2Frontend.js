import React, { Component, useEffect, useState } from 'react';

import './reelfrontend.css'
import { CiHeart } from "react-icons/ci"

import { AiFillHeart } from "react-icons/ai"
import moment from 'moment';
import { FaRegEye } from "react-icons/fa"

import { EmblaCarousel } from './carouselhome';
import ReactPlayer from 'react-player'
import Modal from '../portal/portal';
import ModalStory from '../portal/portalpost';
const domain=process.env.REACT_APP_Domain



const Reel2 =()=>{


const [Storys,setStorys]=useState([])
const [Error,setError]=useState('')
const [Storyopen,setStoryopen]=useState('')
const [Loading,setLoading]=useState(true)
const [MountStory,setMountStory]=useState(false)
const [countViews,setCountViews]=useState(0)
const [countLike,setCountLike]=useState(0)
const [StorysLocal,setStoryLocal]=useState([])
let postSelect=''
useEffect(()=>{


const yourstory=localStorage.getItem("story")?JSON.parse(localStorage.getItem("story")):[]
setStoryLocal(yourstory)

const fetchStorys = async()=> {try {
const res= await fetch(`${domain}/frontend/reels`);
if(!res.ok ) throw new Error ("Không có dữ liệu ảnh trả về")
const data=await res.json()


const newdata =await Array.isArray(yourstory)? data.map(item =>{ 
 let localitem= yourstory.find(
    localitem => localitem.id == item.idReel
  ) 
  return localitem
  ?{ 
        ...item,
        liked: localitem.like,
        view:true
      }
    : {
        ...item,
        view: false,
        liked: false
     };
}):
 data.map(item => ({...item,
        view: false,
        liked: false
     })
)
setStorys(newdata)
setLoading(false)

} 
catch(err){console.log(err)
  setError(err.message)
setLoading(false)
}
}
fetchStorys()
},[])
const viewStory=(type,id,Link)=>{

setCountViews(countViews+1)
setMountStory(!MountStory)
postSelect=Storys.find(item=>item.idReel==id)
setStoryopen(postSelect)

let viewStorys=StorysLocal?StorysLocal.find(item=>item.id==id)?StorysLocal:[...StorysLocal,{id:id,viewd:true}]:[{id:id,viewed:true}]

localStorage.setItem("story",JSON.stringify(viewStorys))
setStoryLocal(viewStorys)
setCountViews(postSelect.viewed)
setCountLike(postSelect.reaction)
setStorys(Storys.map(item=>item.idReel==id?{...item,view:true}:item))
const viewed = async ()=>{try {const res= await fetch(`${domain}/viewstory`, {
    headers:{'Content-Type':'application/json'},         
    method: 'POST',
             body:JSON.stringify({views:1,id:id})} )
if(!res.ok) throw new Error ('Không lấy được data')
const data=await res.json()

}
catch(error){console.log(error.message)}
}
viewed()
}


 const handleLike=(id,Active)=>{

  
  console.log(Active)
  const newActive=!Active
  setStoryopen({...Storyopen,liked:newActive})

  setCountLike(newActive?countLike+1:countLike-1)

  const Statusinteract={id:id,like:newActive,viewd:true}
 StorysLocal.find(items=>items.id==id)?setStoryLocal(StorysLocal.map(item=>item.id==id?{...item,like:newActive}:item)):setStoryLocal([...StorysLocal,Statusinteract])
 const newStorysLocal=StorysLocal.find(items=>items.id==id)?StorysLocal.map(item=>item.id==id?{...item,like:newActive}:item):[...StorysLocal,Statusinteract] 
 console.log(newStorysLocal)
 localStorage.setItem("story",JSON.stringify(newStorysLocal))
  
  const addlike=newActive?1:-1
  setStorys(Storys.map(item=>item.idReel==id?{...item,liked:newActive,reaction:item.reaction+addlike}:item))
const Liked = async ()=>{try {const res= await fetch(`${domain}/likestory`, {
    headers:{'Content-Type':'application/json'},         
    method: 'POST',
             body:JSON.stringify({like:addlike,id:id})} )
if(!res.ok) throw new Error ('Không lấy được data')
const data=await res.json()

}
catch(error){console.log(error.message)}
}
Liked()
} 


return (
<div>

  <div className="stories-list">
    {!Error&&!Loading&&Storys.map((item) => (
    <div className={`${item.view?"story-item-viewed":"story-item"}`} key={item.id}>
      {item.type === "img" ? (
        <img
         onClick={()=>viewStory(item.type,item.idReel,item.Link)}
          src={item.Link}
          alt={item.Note || ""}
         
          style={{
            borderRadius:"25%",
            width: "100p%",
            height: "100%",
            aspectRatio:1/1,
            objectFit:'cover'
          }}
        />
      ) : item.type === "video" ? (
        <ReactPlayer
        onClick={()=>viewStory(item.type,item.idReel,item.Link)}
          src={item.Link}
          style={{
            borderRadius:"25%",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : null}
    
    </div>))}
    </div>
 <ModalStory isOpen={MountStory}  onClose={() => setMountStory(false)}>
 <div className='StoryOpen'>{Storyopen.type==='img'?<img  src={Storyopen.Link}
 style={{maxWidth:'800px',height:"60vh",color:'blue',overflow: "hidden"}}
          alt={Storyopen.Note || ""}/>
       :Storyopen.type === "video" ? 
        <div className='player'>
        <ReactPlayer className='videoplayer'  src={Storyopen.Link}
       style={{maxWidth:"800px",height:"60vh",aspectRatio:16/9,width:"100%"}}
        controls
        
        />
        </div>:null}
        <div className='containerLikeView'>
        <div><FaRegEye/> {countViews}</div>
        <div onClick={()=>handleLike(Storyopen.idReel,Storyopen.liked)} className={`${Storyopen.liked?"btn-liked-story":""}`}  style={{cursor:"pointer"}} > {Storyopen.liked?<AiFillHeart/>:<CiHeart/>}{countLike}</div>
        </div>
        <p style={{fontFamily: "Tahoma",color:'blue',fontSize:'20px'}}>{Storyopen.Note}</p>
        <p  style={{fontFamily: "Tahoma",display:"flex",marginLeft:"auto"}}> Ngày đăng {moment(Storyopen.date).format('DD-MM-YYYY')}</p>
        </div>
</ModalStory> 
</div>)
}
  

export default Reel2;
/* 
function handleSelectMovie(id){
seSelectedId(selectedId)=>(id==selectedId?null:id)}
function watchedMovie({movie}){
return (
<li>
<img src={movie.Poster} alt ={ảnh poster}
<h3>{movie.title}</h3>
<div>
<p><span>ngôi sao </span>
<span>{movie.rating}</span>
<p>
<span>{movie.runtime}</span>
)}
function handleSelectMovie(id)


*/