import { createContext, useEffect, useState } from "react";
import Post from "../dashboard/ListCars/manageposts";
const domain=process.env.reactdomain
export const ProductContext=createContext()
export const AppProvider=({children})=>{
    const [cars,setCars]=useState([])
       useEffect(()=>{
   const carnames= {     method:"GET",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(card)} 
const fetchListProduct = async()=> {try {
const res= await fetch(API_Cars,carnames);
console.log(res)
if(!res.ok ) throw new Error ("failed to fetch")    
const data=await res.json()
setCars(data)

} 
catch(err){alert(`error contextpost ${err.message}`)
    }
 }
 fetchListProduct()
},[])
    
    return  (
    <ProductContext.Provider value={cars}>
  {children}
    </ProductContext.Provider>


)}