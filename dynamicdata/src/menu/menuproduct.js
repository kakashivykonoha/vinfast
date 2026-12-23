import { useEffect, useState } from "react";
import './menuproduct.css'
import { MdOutlineFilterAltOff } from "react-icons/md"

import { PiTrafficSignDuotone } from "react-icons/pi"
import { Link } from "react-router-dom";
import { TbView360Number } from "react-icons/tb"
import { FaCarOn } from "react-icons/fa6"
import { CiStar } from "react-icons/ci"
import { FaRegEye } from "react-icons/fa"

const domain=process.env.REACT_APP_Domain
export const Menu =()=>{
const [cars,setCars]=useState([''])
const [carsFilter,setCarsFilter]=useState([''])
const [Loading,setLoading]=useState(true)
const [Error,setError]=useState('')
const [countViews,setCountViews]=useState(0)
const [Sort,setSort]=useState('')
const [colorfilter,setcolorfilter]=useState({})
const [Fillteroff,setFilteroff]=useState(false)
useEffect(()=>{
const fetchListProduct = async()=> {try {
const res= await fetch(`${domain}/frontend/menu/products`)
if(!res.ok) throw new Error ('can not fetch api ')    
const data=await res.json()

setCars(data)
setCarsFilter(data)
setLoading(false)
} 

catch(err){setError(err.message)
    setLoading(false)
}}
 fetchListProduct()
},[])
const handleSort = (e) => {
  const sort = e.target.value;
setSort(sort)
  const f = carsFilter.slice();

  if (sort === "Interest") {
    f.sort((a, b) => b.view - a.view);
  } 
  else if (sort === "HightoLow") {
    f.sort((a, b) => Number(b.price) - Number(a.price));
  } 
  else if (sort === "LowtoHigh") {
    f.sort((a, b) => Number(a.price) - Number(b.price));
  }
   setCars(f)
  setCarsFilter(f);
};
    
const countview =(id)=>{
const view=countViews+1
  
const viewed = async ()=>{try {const res= await fetch(`${domain}/viewproduct`, {
    headers:{'Content-Type':'application/json'},         
    method: 'POST',
             body:JSON.stringify({views:view,id:id})} )
if(!res.ok) throw new Error ('Không lấy được data')
const data=await res.json()
 setLoading(false)
}
catch(error){console.log(error.message)
  setError(error.message)
  setLoading(false)
}
}
viewed()
setCountViews(0)
}
const HandleFilter=(a)=>{
  setFilteroff(true)
/* setCarsFilter(cars.filter(item=>item[a]==1)) */
setcolorfilter({color:a})
 const f=cars.filter(item=>item[a]==1).slice()
if (Sort === "Interest"||Sort ==='') {
    f.sort((a, b) => b.view - a.view);
  } 
  else if (Sort === "HightoLow") {
    f.sort((a, b) => Number(b.price) - Number(a.price));
  } 
  else if (Sort === "LowtoHigh") {
    f.sort((a, b) => Number(a.price) - Number(b.price));
  }
setCarsFilter(f)

}

return(
    <div>
     <div className="FilterandSort">
        {Fillteroff&&<p onClick={()=>{setCarsFilter(cars);setcolorfilter('');setFilteroff(false)}} style={{cursor:'pointer',fontSize:'25px',marginRight:'40px',marginBottom:'5px',marginLeft:'10px',color:'blueviolet'}}><MdOutlineFilterAltOff/></p>}
        <button onClick={()=>HandleFilter('FullADAS')} className={`${colorfilter.color=='FullADAS'?'colorfilter':''}`}><FaCarOn/> Full ADAS</button>
        <button onClick={()=>HandleFilter('recoginition_signtraffic')} className={`${colorfilter.color=='recoginition_signtraffic'?'colorfilter':''}`}><FaRegEye /> <PiTrafficSignDuotone />Nhận diện biển báo</button>
        <button onClick={()=>HandleFilter('camera360')} className={`${colorfilter.color=='camera360'?'colorfilter':''}`}>Camera 360 <TbView360Number /></button>
           <select  onChange={handleSort}>
               <option value="Interest">Theo độ quan tâm </option>
               <option value="HightoLow">Giá từ Cao xuống thấp </option>
               <option value="LowtoHigh">Giá từ Thấp lên cao </option>
           </select>
        
        </div>   
        <div className="menu">
{Loading&&<p>....Loading</p>}
{Error&&<p>Error happen {Error}</p>}
{!Error&&!Loading&&carsFilter.map(item=>
 
<div onClick={()=>countview(item.id)} className="menu-item">
<Link className="Linkproduct" to={`/products/${`${item.namecar}${item.version||""}`.trim().toLowerCase().replace(/\s+/g, "-")}/${item.id}`}>
<img src={item.avatar} alt='anh xe'/>
<div style={{fontSize:"500",display:'flex',gap:"10px",flexDirection:"column",justifyContent:"center", alignItems: "center"}}>
<h4 >{item.namecar} {item.version}</h4>
<h6 style={{color:"green"}}>{Number(item.price).toLocaleString()} Đồng</h6>
  </div>
  </Link>


</div>)}
</div>
    </div>
)
}