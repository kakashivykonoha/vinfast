import { createContext, useEffect, useState } from "react";
import Post from "../dashboard/ListCars/manageposts";
const a=process.env.REACT_APP_Domain
const domain=process.env.reactdomain
export const ProductContext=createContext()
export const AppProvider=({children})=>{
    const [cars,setCars]=useState([])
       
    const API_Cars=`${a}/api/products`
    useEffect(()=>{
          const authen = { method: 'GET',
        headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}

const fetchListProduct = async()=> {try {
const res= await fetch(API_Cars,authen);
console.log(res)
if(res.status==500 ) throw new Error ("Vui lòng đăng nhập")    
const data=await res.json()
console.log(data)
setCars(data)

} 
catch(err){console.log(err)
    }
 }
 fetchListProduct()
},[])
    
    return  (
    <ProductContext.Provider value={cars}>
  {children}
    </ProductContext.Provider>


)}