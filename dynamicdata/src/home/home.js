import { EmblaCarousel } from "./carouselhome";

import Footer from "./footer";
import QuoteForm from "../form/form";
import Reel2 from "./reel2Frontend";
import imgbanner from './aa0a223e-5df8-45a6-9cc3-5829e717c446.png'
const { useState,useEffect } = require("react");
export default function Home(){
const [carList,setcarList]=useState([])
const [Error,setError]=useState('')



/* useEffect(()=>{
//try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch('http://localhost:8000/api/products');
console.log(res)
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
console.log(data)
setcarList(data)
} 
catch(err){setError(err.message)}
 
 }
 
fetchCarsintro()
},[]) */
return(<div >
    {/* <div className="banner" style={{position:"absolute",top:'20%',left:'20%',   borderRadius: "20px", width:"30%",zIndex:"-2",clipPath: "polygon(34% 11%, 95% 42%, 100% 75%, 49% 91%, 3% 72%, 0% 25%)"}}>
  <img style={{ objectFit:'cover',width:'100%',height:'auto'}} src={imgbanner}></img>
  
    </div>
    <div className="banner" style={{position:"absolute",top:'15%',left:'0%',   borderRadius: "20px", width:"30%",zIndex:"-2",clipPath: "polygon(21% 13%, 43% 16%, 60% 32%, 62% 68%, 35% 82%, 3% 72%, 0% 25%)"}}>
  <img style={{ objectFit:'cover',width:'100%',height:'auto'}} src={imgbanner}></img>
  
    </div> */}
<Reel2/>
    <EmblaCarousel/>
    <QuoteForm/>
<Footer/>
    </div>)}