import { FaSearch } from "react-icons/fa";
import { useState,useEffect } from "react";

import './calculate.css'
/* const Xpanders=[
    {name:'Xpander premium',price:659000000,promotion:35000000,pricetax:620,type:'car',seats:7},
    {name:'Xpander AT',price:598000000,promotion:"",pricetax:590,type:'car',seats:7},
    {name:'Xpander MT',price:568000000,pricetax:555,type:'car',seats:7},
    {name:'Xpander Cross',price:699000000,promotion:80000000,pricetax:657,type:'car',seats:7},
    {name:'Xforce GLX',price:605000000,promotion:45000000,pricetax:599,type:'car',seats:5},
    {name:'Xforce Luxury',price:692000000,promotion:47000000,pricetax:692,type:'car',seats:5},
    {name:'Xforce Ultimate',price:72000000,promotion:80000000,pricetax:657,type:'car',seats:5},
    {name:'Destinator Ultimate',price:855000000,promotion:35000000,pricetax:855,type:'car',seats:5},
    {name:'Destinator Premium',price:780000000,promotion:35000000,pricetax:780,type:'car',seats:5},
    {name:'Attrage Premium',price:490000000,promotion:43000000,pricetax:490,type:'car',seats:5},
    {name:'Attrage CVT',price:465000000,promotion:'',pricetax:490,type:'car',seats:5},
    {name:'Attrage MT',price:380000000,promotion:46000000,pricetax:370,type:'car',seats:5},
    {name:'Triton GLX',price:655000000,promotion:49000000,pricetax:924,type:'pickup',seats:5},
    {name:'Triton GLS',price:732000000,promotion:46000000,pricetax:782,type:'pickup',seats:5},
    {name:'Triton GLS 4x4',price:862000000,promotion:56000000,pricetax:924,type:'pickup',seats:5}
] */

const provinces=["Hà Nội","Huế","Quảng Ninh","Cao Bằng","Lạng Sơn","Lai Châu","Điện Biên","Sơn La","Thanh Hóa",
    "Nghệ An","Hà Tĩnh","Tuyên Quang","Lào Cai","Hồ Chí Minh","Thái Nguyên","Bắc Ninh",
    "Hải Phòng","Cà Mau","An Giang"]
export default function CalculationRegisterCar ({PromotionPrice,CarInfo}){
    const [CarRegister,setCarRegister]=useState({
        
        province:'',
        transportation:'false'
    })
    const [Result,setResult]=useState({Tax:0,inspectionfee:140000,maintainroad:'',LiabilityInsurance:'',licensefee:''})
    console.log(PromotionPrice)
    console.log(CarInfo)
    const [Table,setTables]=useState()
  
    
    const handleChange=(e)=>{setCarRegister({...CarRegister,
    province: e.target.value,
    
})
const transportation =CarRegister.transportation
const province =e.target.value
let a=''
console.log(transportation)
if(transportation){a= CarInfo.seats<6?756000:1080000}
else{
   a=CarInfo.seats<6?480700:873400 } 

     setResult(c=>({...c,maintainroad:transportation?180000:140000,licensefee:province=='Hà Nội'||province=='Hồ Chí Minh'?14000000:1000000,
LiabilityInsurance:a}))

}
    
    const handleChange2=(e)=>{setCarRegister({...CarRegister,
    transportation: e.target.checked})

    const transportation =e.target.checked
const province =CarRegister.province
let a=''
console.log(transportation)
if(transportation){a= CarInfo.seats<6?756000:1080000}
else{
   a=CarInfo.seats<6?480700:873400 } 

    setResult(c=>({...c,maintainroad:transportation?180000:140000,licensefee:province=='Hà Nội'||province=='Hồ Chí Minh'?14000000:1000000,
LiabilityInsurance:a}))
}
    
   
    const totalRegister=Number(PromotionPrice)+Number(Result.Tax)+Number(Result.inspectionfee)+Number(Result.maintainroad)*12+Number(Result.LiabilityInsurance)+Number(Result.licensefee)
    
    console.log(totalRegister)
    console.log(Result)
    return (
    <div className="RegisterCar">


        <div style={{marginTop:'10px',gap:"15px",display:'flex',flexDirection:"column"}}>
        <div><select name='province'  onChange={handleChange}>
        <option value='' >Nhập tên tỉnh</option>
       {provinces.map((province,index)=>(
            <option key={index}>{province}</option>
       ))}
       </select></div>
       
       <div><label name='trasportation' style={{color:'black'}}>Xe kinh doanh vận tải</label> <input name='trasportation' checked={CarRegister.transportation} type="checkbox" onChange={handleChange2}/></div>
       
    
        </div>
        <p>Phí trước bạ: {Result.Tax} đồng</p>
        <p>Phí bảo trì đường bộ 1 năm: {Result.maintainroad&&(Result.maintainroad*12).toLocaleString()+` đồng`}</p>
        <p>Phí bảo hiểm trách nhiệm dân sự: {Result.LiabilityInsurance&&Result.LiabilityInsurance.toLocaleString()+` đồng`}</p>
        <p>Phí đăng ký biển số: {Result.licensefee&&Result.licensefee.toLocaleString()+ ` đồng`} </p>
        <p>Phí đăng kiểm: {Result.inspectionfee&&Result.inspectionfee.toLocaleString()+` đồng`} </p>
        {totalRegister&&totalRegister.toLocaleString()+` Đồng`}
        </div>)


    
    }