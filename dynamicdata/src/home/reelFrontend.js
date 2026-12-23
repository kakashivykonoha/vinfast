import React, { Component, useState } from 'react';
import data from '../data';

import { IoIosClose } from "react-icons/io"
import { FaRegWindowClose } from "react-icons/fa";
import { EmblaCarousel } from './carouselhome';


const Reel =()=>{
const [imgOpen,setimgOpen]=useState('')
const [active,setActive]=useState('')
  const viewImage=(e,f)=>{
setimgOpen(e)
localStorage.removeItemItem('view',true)
setActive(f)
console.log(e)

}

console.log(localStorage.getItem("view"))

return (
<>

  <div className="stories-list">
    {data.map((item, index) => 
      <div className="story-item"
      /* className={i===active?"active:""} */
      
      >
        <div className={index===active?"seen":""} >
        <img
          src={item.image}
          
          onClick={()=>viewImage(item.image,index)}
        />
        </div>
    </div>)}  
    
    </div>
    {imgOpen&&<div className='showStory'><div onClick={()=>setimgOpen('')}><FaRegWindowClose /></div><img  src={imgOpen}></img></div>}

    </>)
}
  

export default Reel;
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