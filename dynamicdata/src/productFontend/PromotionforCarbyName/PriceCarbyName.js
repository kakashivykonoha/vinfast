import './Pricecarbyname.css';
import moment from 'moment';
import CarouselHeaderdemo from '../carouselheaderproductdemo';
import PromotionProduct from '../Promotion';
import {createContext, useEffect, useState } from 'react';
const domain=process.env.REACT_APP_Domain
export const InfoCarContext=createContext()
export default function InfoandCalculationbyName({info,PricebyTypeandColor,setPricebyTypeandColor}){
const [Index,setIndex]=useState(0)
const [error,seterror]=useState('')
const [productSelect,setProductSelect]=useState(0)
const [loading,setLoading]=useState(true)
const [Promotion,setPromotion]=useState([])
const [dynamicIndex,setDynamicIndex]=useState(0)

  useEffect(()=>{

  if(Index>=info.length){
  return setIndex(0)}
    
}
,[info])  
    
/* useEffect (()=>{

const fetchInfo = async()=> {try {
const res= await fetch(`http://localhost:8000/frontend/menu/products/${id_product}`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
console.log(data)
setCarInfo(data)
setLoading(false)
} 
catch(err){console.log(err.message)
  seterror(err.massage)
  setLoading(false)
}}
fetchInfo()
},[]) */

let handleSelect=(e)=>{
  setPricebyTypeandColor(0)
  let selected=info.findIndex(item=>item.id==e.target.value)
  setIndex(Number(selected))
}

 /* console.log(Index>info.length-2)
console.log(Index)
useEffect(()=>{
if(Index){
if(Index==Number(info.length)){setDynamicIndex(info.length-1)}
else{if(Index>info.length){setDynamicIndex(0)}
else{setDynamicIndex(Index)}
}}}
,[info.namecar]) */

return (
<div className='info-carsSelect'>
{/* {loading&&<>....Loading</>} */}
<div className='container-cars-calculator'>
{info&&<div style={{fontWeight:'600',fontSize:'20px'}} >
    <select style={{color:'#1c2020',borderRadius:'5px',border:'2px solid #b4b5f3',background: "linear-gradient(165deg, #9df0e2, #b0d5eb, #a9d4fd, #b9e1f1)",padding:"5px"}} onChange={handleSelect} defaultValue={info[0]}>
        {info.map((item) => (
            <option key={item.id}  value={item.id}>
               {item.namecar} {item.version}
            </option>
        ))}
 </select>
 {console.log("Index4")}
 </div> }
 <div style={{fontWeight:'500',fontSize:'22px',color: '#007BFF',
  fontFamily: "'Segoe UI', Arial, sans-serif"}}>
{info&&info.length >0&&<div>
    
<p>Giá xe: {(Number(info[Index==info.length?info.length-1:Index>info.length?0:Index].price)).toLocaleString('vi-VN')} đồng</p>
{PricebyTypeandColor>0&&<h5 style={{color:'blue'}}>+ {PricebyTypeandColor.toLocaleString()} đồng</h5>}
</div>
}
</div>
<div style={{fontSize:"20px",fontFamily: "'Arial', sans-serif"}}>
{info&&info.length>0&&<PromotionProduct CarInfo={info[Index==info.length?info.length-1:Index>info.length?0:Index]}  carprice={Number(info[Index==info.length?info.length-1:Index>info.length?0:Index].price)+PricebyTypeandColor} id_product={info[Index==info.length?info.length-1:Index>info.length?0:Index].id}/>}
  </div>
  </div>
  <div className='carousel-image-dynamic'>
  <div>{info&&info.length>0&&<CarouselHeaderdemo setColorPrice={setPricebyTypeandColor} idproduct={info[Index==info.length?info.length-1:Index>info.length?0:Index].id}/>}

  </div>
  </div>
  </div>

  )  }


  



