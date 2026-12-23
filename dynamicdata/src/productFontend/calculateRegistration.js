import moment from 'moment';
import {createContext, useEffect, useState } from 'react';
import PromotionProduct from './Promotion'
const domain=process.env.REACT_APP_Domain
export const InfoCarContext=createContext()

export default function InfoandCalculation({id_product,priceofcolor}){
  
  const [CarInfo,setCarInfo]=useState([])
    const [error,seterror]=useState('')
 const [loading,setLoading]=useState(true)
    const [Promotion,setPromotion]=useState([])
    
    
useEffect (()=>{

const fetchInfo = async()=> {try {
const res= await fetch(`${domain}/frontend/menu/products/${id_product}`);
/* cái này để phần chọn xe nếu là name thì lấy đúng tên không thì thôi */
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setCarInfo(data)
setLoading(false)
} 
catch(err){console.log(err.message)
  seterror(err.massage)
  setLoading(false)
}}
fetchInfo()
},[])

return (
<div>
{loading&&<>....Loading</>}
   {<div >
    <h4>{CarInfo.namecar} {CarInfo.version}</h4>
        <h4 >Giá {(Number(CarInfo.price)).toLocaleString()} đồng</h4>
        {priceofcolor>0&&<h5 style={{color:'red',fontWeight:'500'}}>+{priceofcolor.toLocaleString()} đồng</h5>}
       {CarInfo.Last_update&&`Ngày cập nhật:${moment(CarInfo.Last_update).format('DD-MM-YYYY')}`}
    

    </div>}
    <div>
  <PromotionProduct id_product={id_product} carprice={Number(CarInfo.price)+priceofcolor}  CarInfo={CarInfo} />

        
    </div>
</div>

)}