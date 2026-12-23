import moment from 'moment';
import {useEffect, useState } from 'react';
import './Promotion.css'
import { FcCalculator } from "react-icons/fc"
import Modal from '../portal/portal';
import { Middleware } from './bank/midlewarebank';
import ModalBank from '../portal/portalBank';
import { RiBankCardFill } from "react-icons/ri"
import CalculationRegisterCar from './calculationregistercar/calculate';
const domain=process.env.REACT_APP_Domain
export default function PromotionProduct({id_product,carprice,CarInfo}){
    const [CarPromotions,setCarPromotions]=useState([])
    const [error,seterror]=useState(null)
 const [loading,setLoading]=useState(true)
 const [mountCalculate,setMountCalculate]=useState(false)
 const [MountBank,setMountBank]=useState(false)
/*      const [Disabled,setDisabled]=useState([]) */
     const [CalculationCarPrice,setCalculationCarPrice]=useState(carprice)
  
    
useEffect (()=>{
setCalculationCarPrice(carprice)

const fetchPromotions = async()=> {try {
const res= await fetch(`${domain}/frontend/promotions/${id_product}`);
/* cái này để phần chọn xe nếu là name thì lấy đúng tên không thì thôi */
if(res.status===404 ){ 
    const data = await res.json();
   
    throw new Error(data.message);}
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")

const data=await res.json()
/*  setDisabled(Array(data.length).fill(false)) */

const newData=data.map((item,index)=>({...item,Active2:0,Disabled:false}))
setCarPromotions(newData)

setLoading(false)
} 
catch(err){console.log(err.message)
  seterror(err.message)
  setLoading(false)
}}
fetchPromotions()
},[id_product])
/* const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const name = target.name;
    setInputs(values => ({...values, [name]: value}))*/
const Handlecheked=(e,index,id,level,category)=>{
const selected=CarPromotions.find(item=>item.id==id)

if(e.target.checked){
switch(Number(level)){
case 0:

setCarPromotions(CarPromotions.map(item=>item.id==id?({...item,Active2:1}):item))
break 
case 1:
setCarPromotions(CarPromotions.map(item=>{if(item.id==id) { return({...item,Active2:1})
}
else {
 return  item.category==category? ({...item,Disabled:true}):item
}}))
break
case 2:
  console.log(2)
  setCarPromotions(CarPromotions.map(item=>{if(item.id==id) { return({...item,Active2:1})

}
else {
 return  item.level==3?item:({...item,Disabled:true})
}}))
break 
case 3:
  setCarPromotions(CarPromotions.map(item=>{if(item.id==id) { return({...item,Active2:1})}
  else {
    return item.category==category?({...item,Disabled:true}):item


}})

)}}
else {
  switch(level){
   case 0:
  
    setCarPromotions(CarPromotions.map(item=>(item.id==id?{...item,Active2:0}:item)))
    break 
case 1:
      setCarPromotions(CarPromotions.map(item=>(item.id==id?{...item,Active2:0}:{...item,Disabled:false})))
      break
case 2:
   setCarPromotions(CarPromotions.map(item=>(item.id==id?{...item,Active2:0}:{...item,Disabled:false})))
   break
   case 3:
   setCarPromotions(CarPromotions.map(item=>{if(item.id==id){return ({...item,Active2:0})}
   else {
    return item.category==category?({...item,Disabled:false}):item
   }}))
}
}}


const total=CarPromotions.filter(item=>item.Active2==1).reduce((result,prod)=>{
 return result - (Number(prod.info_name)>1?Number(prod.info_name):Number(result)*Number(prod.info_name))}
,Number(carprice))

return (
<div>
{loading&&<>....Loading</>}
{error&&<>{error}</>}
   {!error&&<div className='promotionproduct'>
    {CarPromotions.map((item,index)=><div>{item.info_name&&<input style={{marginRight:'5px'}}  type='checkbox' checked={item.Active2==1}  disabled={item.Disabled} onChange={(e)=>Handlecheked(e,index,item.id,item.level,item.category)} name="promotion" ></input>}<span>{item.name_promotions}</span>  {item.info_name&&<span style={{padding:'3px',color:'red',fontSize: "smaller",background:"#DFFF00", borderRadius:'8px'}}>-{Number(item.info_name)>1?`${Number(item.info_name).toLocaleString()} đồng`:`${Number(item.info_name*100).toLocaleString()} % `}</span>}</div>)}
    </div>}
{total>0&&<p className='Calculated-Price'>Giá sau khuyến mãi: {total.toLocaleString()} đồng</p>}
<div className='containerBtn-bank-registration'style={{display:"flex",gap:'20px'}}>
<button type='button'  onClick={()=>setMountCalculate(!mountCalculate)} style={{ borderRadius: '10px',background: 'linear-gradient(135deg, #40E0D0, #00A6C7)',
color: '#474141',fontWeight: '600', marginBottom:'5px'}}>Tính giá lăn bánh <FcCalculator /></button>
<Modal isOpen={mountCalculate}  onClose={() => setMountCalculate(false)}>
<CalculationRegisterCar PromotionPrice={total} CarInfo={CarInfo}/>
</Modal>
<button type='button' onClick={()=>setMountBank(!MountBank)} style={{ borderRadius: '10px',background: 'linear-gradient(135deg, #40E0D0, #00A6C7)',color: '#474141',fontWeight: '600', marginBottom:'5px'}}>Vay ngân hàng < RiBankCardFill style={{color:"white"}} /></button>
<ModalBank isOpen={MountBank} onClose={()=>setMountBank(false)}>
<Middleware CarInfo={CarInfo} />
</ModalBank>

</div>
</div>

)}