import {useEffect, useState} from "react"
import { createContext,useContext} from "react"
import CarsProduct from "../../../productFontend/frontendproduct"
import GrandChildren from "./grandchild"
import Children from "./children"
import ParentProduct from './contextside'
import { useParams } from "react-router-dom"
export const SpectitleContext=createContext()
const domain=process.env.REACT_APP_Domain
export default function ParentSpecificationTitle(){

    const [Parent,setParent]=useState({name:'',description:''})//cái này để set mô tả và tên
    const [listParent,setListParent]=useState([])
    const [Error,setError]=useState(null)
    const [loading,setloading]=useState(true)
/* const [person, setPerson] = useState({
  name: 'Niki de Saint Phalle',
  artwork: {
    title: 'Blue Nana',
    city: 'Hamburg',
      }})
const nextArtwork = { ...person.artwork, city: 'New Delhi' };
const nextPerson = { ...person, artwork: nextArtwork }; 
console.log(nextPerson)
*/

const {id}=useParams()

//cái này set list của Lebel,name
useEffect(()=>{
//try catch để block error

 const fetchCarsintro = async()=> {try {
const res= await fetch(`${domain}/api/titles`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListParent(data)
setloading(false)
} 
catch(err){setError(err.message)
    setloading(false)
}
 
 }
 
fetchCarsintro()
    },[])

const handleChange=(e)=>{setParent({...Parent,[e.target.name]:e.target.value}) }

var handleAdd=(e)=>{
    e.preventDefault();
        if(!Parent.name&&!Parent.description) return
   const newParent={id:Date.now(),...Parent}

const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(Parent)}
    const sendTitle=async()=> {try {const res= await fetch(`${domain}/api/titles`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()

setListParent(data)
console.log("Gửi data thành công")
}
catch(err){setError(err.message)}}
sendTitle()
 /* fetch('http://localhost:8000/api/product/title/1',{method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(Parent)}).then(()=>{
            console.log('add thành công thông số')}).catch(err=>setError(err.message)) */

}        
 

/*  */
/* sendTitle() */


const handleDelete=(x)=>{
setListParent(listParent.filter((note)=>note.id!==x))
    //nên chọn là id vì chọn name nếu có 2 cái trùng sẽ bị xóa
}


return(

<div className='parentbackend'>

<div >
       
<h1>Nhập tiêu đề thông số kỹ thuật</h1>
<form method="POST">
  <input name='description' value={Parent.description} placeholder="tên tiêu đề tiếng việt" onChange={handleChange}/>
  <input name='name' value={Parent.name} placeholder="tieng anh khong dau" onChange={handleChange}/>
  <button type='submit' method='post' onClick={handleAdd}>Thêm tiêu đề thông số</button>
  </form>
<> {Error}</>
{loading&&<>Loading.....</>}
 {!Error&&<div>{listParent.map((item,index)=>(<h4  style={{backgroundColor:"Cyan",borderRadius:"10px",padding:"10px"}} >{item.id_specif}. {item.description}/{item.name}</h4>

  ))}</div>} 
</div>

    <div>
<SpectitleContext.Provider value={listParent}>
    <Children/>
    
    
</SpectitleContext.Provider>
  </div>
</div>
)}
