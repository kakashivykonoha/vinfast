import PostProduct from './newPost';

import { Navigate } from "react-router-dom";
import './dashboard.css'
import { MdDelete } from "react-icons/md";
import { IoCashOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { FaHistory } from "react-icons/fa"
import { useState,useEffect } from "react";
import { FaRegMessage } from "react-icons/fa6"
import { Outlet,Link,nav, useNavigate } from "react-router-dom";
import HomeImagesCarousels from "./uploadImageCarouselHome";
import { FaRegPenToSquare } from "react-icons/fa6";
import { BsMenuButtonWide } from "react-icons/bs"
import { createContext,useContext} from "react"
export const SpectitleContext=createContext()
const domain=process.env.REACT_APP_Domain


const API_Cars=`${domain}/api/products`

export const AddnewProduct=()=>{
const navigate=useNavigate
const [cars,setCars]=useState([''])
const [carid,setCarid]=useState([{namecar:'',price:'',version:''}])
const [loading,setLoading]=useState(true)
const [err,setError]=useState(null)
const [editId,setEditId]=useState()
const [showAddproducts,setshowAddproducts]=useState(false)
const [PostUpdate,setPostUpdate]=useState([{namecar:'',version:'',price:''}])
const [Errorupdate,setErrorupdate]=useState(null)


useEffect(()=>{
 const authen = { method: 'GET',
    headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}

const fetchListProduct = async()=> {try {
const res= await fetch(API_Cars,authen);
console.log(res)
if(res.status==500) throw new Error ("Vui lòng đăng nhập")    
const data=await res.json()
console.log(data)
setCars(data)
setLoading(false)
} 
catch(err){setError(err.message)
    setLoading(false)
}
 
 }
 fetchListProduct()
},[])
/* fetch(API_Cars,{
            
    method: 'GET',
    headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}
        }).then((res)=>{
   if(!res.ok){ new Error ('Failed to fetch data')
   }
else {return res.json()}}).then(data=>{setCars([]);
    console.log(data)
    setLoading(false)}).catch(
        (err)=>{setError(err.message);
            setLoading(false)
        }
    )
 */


const handleChange=e=>{
const a={...PostUpdate[0],[e.target.name]:e.target.value}
console.log(a)
    setPostUpdate([a])
}


const onSubmitUpdate = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(`${domain}/api/product/${editId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(PostUpdate[0])
        });

        if (!response.ok) {
            throw new Error(`Lỗi HTTP: ${response.status}`);
        }

        const result = await response.json();
        setEditId(0)    
        setCars(result[1])

    } catch (err) {
        console.log('Lỗi cập nhật:', err);
    }
};

        


const handleEdit=(id)=>{
setEditId(id);
 setPostUpdate(cars.filter(item=>item.id==id))
}
const handleCheck=(e,id)=>{
    const check=e.target.checked?1:0
console.log(check)
 const sendpublic = async ()=>{try {const res= await fetch(`${domain}/api/product/${id}`, {
             method: 'PUT',
             headers:{'Content-Type':'application/json'},
              body:JSON.stringify({public:check})})
if(!res.ok) throw new Error ('Can update public')
const data=await res.json()
setCars(data[1])}

catch(error){console.log(error.message)}
}
sendpublic()

}
return (<>
<h1>Cars Dash</h1>

    {!err&&<div className='newPost'>
    <Link  to={`/dashboard/messengeradmin`}>
    <button style={{margin:'5px'}}>Messenger <FaRegMessage /></button>
    </Link>
    <Link  to={`/dashboard/posts`}>
    <button style={{margin:'5px'}}>Quản lý bài viết <BsMenuButtonWide /></button>
    </Link>
        <Link  to={`/dashboard/story`}>
    <button style={{margin:'5px'}}>Quản lý reel < FaHistory /></button>
    </Link>
    </div>} 
<div className="addproduct">
{!err&&<Link  className='addproduct'  onClick={()=>setshowAddproducts(!showAddproducts)} to= "add">Thêm xe mới</Link>}
</div>
{Errorupdate &&<div>{Errorupdate}</div>}
{showAddproducts&&<Outlet />}
{/* chỗ post sản phẩm */}
{!err&&<HomeImagesCarousels/>}
<div className="product-content">
{loading&&<p>Loading</p>}
{err && <div className="error">{err}</div>}
{!loading&&!err&& (
    <main className="carslist">
        
        {cars.map((car,index)=>(
            
            car.id===editId ?
        
           <form method="PUT">
           <div className="car-items-edit" key={car.id}>
            <button style={{border:'none',background:'none'}} onClick={()=>{setEditId(0)}}>◀</button>
           <p>Tên xe:<input name='namecar' type='text' placeholder="viết liền không dấu" value={PostUpdate[0].namecar}   onChange={handleChange}></input></p>
           <p>Giá bán: <input name='price' type='text' value={PostUpdate[0].price}   onChange={handleChange}/></p>
           <p>Tên nội bộ:<input name='internal_name' type='text' value={PostUpdate[0].internal_name}   onChange={handleChange}/></p>
           <p>Phiên bản:<input name='version' type='text' value={PostUpdate[0].version}   onChange={handleChange}/></p>
           <button type='submit' onClick={onSubmitUpdate}>Update</button>
           </div>
           </form>
           
:
<div className="car-items">
<Link className="carlistTitle" to={`/dashboard/products/${
    `${car.namecar} ${car.version || ""}`
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
  }/${car.id}`}
  key={car.id} >
 
           <p> {car.namecar.toUpperCase()}</p>
           <p><IoCashOutline/>  Giá bán: {car.price}</p>
           <p>Phiên bản: {car.version}</p>
           <p>Tên nội bộ: {car.internal_name}</p>
            </Link>
           <div className="car-actions">
             <button type='button'><MdDelete/></button>
             <button onClick={()=>handleEdit(car.id)} type='button'><FaRegEdit /></button>
             <button style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'}}><input onClick={(e)=>handleCheck(e,car.id)} style={{marginBottom:'3px'}} checked={car.public==1} type='checkbox'></input></button>
            </div> 

      

</div>

        ))}
    </main>
)}
</div>
</>)}

/* phai them out let nay vao thi moi hien link */



