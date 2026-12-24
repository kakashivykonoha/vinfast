
import { useEffect, useState } from "react"
import "./listproducts.css"
import Modalform from "../portal/portalform";
import FormPopUp from "../form/formpopup";
import { FaBars } from "react-icons/fa";
import { Outlet,Link,nav, useNavigate } from "react-router-dom";
const domain=process.env.REACT_APP_Domain
export const ListProducts=()=>{
const [List,setList]=useState([])
const [ShowMobile,setShowMobile]=useState(true)
const [isOpen, setIsOpen] = useState(false);
useEffect(()=>{
//try catch để block error
 const List = async()=> {try {
const res= await fetch(`${domain}/frontend/products`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setList(data)
} 
catch(err){console.log(err.message)}
 
 }
 
List()
    },[])
 useEffect(() => {
    const showPopup = setTimeout(() => {
        setIsOpen(true);
    }, 10000);
}, [])   

return (
<div className="parent">
    
 <div className='menubarsproductsmobile' onClick={()=>setShowMobile(!ShowMobile)}><FaBars /> </div>   
    {ShowMobile&&<div className="list-header">
        {/*            <Link className="carlistTitle" to={`/dashboard/products/${
    `${car.namecar} ${car.version || ""}`
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
  }/${car.id}`}
  key={car.id} >
   */}

   
{List.map(item=><Link to={`type/${item.internal_name.toUpperCase()}`}>{item.internal_name}</Link>)}

</div>}
 <Modalform  isOpen={isOpen} onClose={() => {setIsOpen(false)}}>
    <FormPopUp/>
    </Modalform>
</div>
)}