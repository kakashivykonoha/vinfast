


import { SpectitleContext } from "./parent"
import { useContext } from "react"
import { useEffect, useState} from "react"
const domain=process.env.REACT_APP_Domain

export default function GrandChildren({id,Childrenspeclist,setChildrenspeclist,Childrenspeclistopen}){
  const titleSpec=useContext(SpectitleContext)
  

    const [grandChildren,setGrandChildren]=useState({children_spec_depth:2,description_eng:'',description_vn:'',id_parent:'',children_specinfo:'',id_product:{id}.id})//cái này để set mô tả và tên
    const [listChildren,setListChildren]=useState([])
    const [Error,setError]=useState(null)
    const [shownewspec,setShownewspec]=useState(true)
    const [GrandChildrenlist,setGrandChildrenlist]=useState([])
    const [ChildrenUpdate,setChildrenUpdate]=useState([{id_children_spec:'',children_specinfo:''}])
const [EditId, setEditId]=useState('')
const speclisturl=`${domain}/api/products/title/specifilistchild/${id}`
useEffect(()=>{
//try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch(speclisturl);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListChildren(data)
} 
catch(err){setError(err.message)}
 
 }
 
fetchCarsintro()
    },[])
useEffect(()=>{
//try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch(`${domain}/api/products/title/grandspecifilistunique`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setGrandChildrenlist(data)

} 
catch(err){setError(err.message)
  console.log(err)
}
 
 }
 
fetchCarsintro()
    },[])

const handleChange=(e)=>{setGrandChildren({...grandChildren,[e.target.name]:e.target.value}) }
var handleAdd=(e)=>{
    e.preventDefault();
        if( !grandChildren.description_eng ||
  !grandChildren.description_vn ||
  !grandChildren.id_parent) return
  
 const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(grandChildren)}
    const sendTitle=async()=> {try {const res= await fetch(`${domain}/api/products/title/specifilist`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()

console.log("Gửi data thành công")
}
catch(err){setError(err.message)
  
}

}
sendTitle()

setGrandChildren({...GrandChildren,description_eng: "", description_vn: "",children_specinfo: ""})
 setTimeout(()=>window.location.reload(),1000)  //để trần nó chạy nhanh quá chưa kịp gửi data

}
const addNew=()=>{setShownewspec(!shownewspec)}         


const handleChange2=(e)=>{
  const selected = GrandChildrenlist.find(
        (item) => item.description_vn === e.target.value
      )
      setGrandChildren((prev) => ({
        ...prev,
        description_vn: e.target.value,
        description_eng: selected.description_eng,
      
      }))
    
    }
 const handleDelete=(x)=>{
console.log(x)
 const del={ method:"Delete",
   headers:{'Content-Type':'application/json'},
  body:JSON.stringify({id:x})}

const sendDelchild=async()=> {try {const res= await fetch(`${domain}/api/product/title/specifilist/${id}`,del)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");

const data=await res.json()
setChildrenspeclist(data)

console.log("Xóa data thành công")
}
catch(err){console.log(err)}
}
sendDelchild() 

}


const handleEdit=(index,id)=>{
setEditId(id)
setChildrenUpdate([{children_specinfo:Childrenspeclist.filter(items=>items.children_spec_depth==2)[index].children_specinfo,id_children_spec:id}])
}
const handleChange5=e=>{
  
  const a={...ChildrenUpdate[0],children_specinfo:e.target.value}
  setChildrenUpdate([a])}



console.log(ChildrenUpdate)

const handleUpdate=(e)=>{
e.preventDefault();
const updatechild={ method:"PUT",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify(ChildrenUpdate)}

const update=async()=> {try {const res= await fetch(`${domain}/api/product/title/specifilist/${id}`,updatechild)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");

const data=await res.json()
setEditId()
setChildrenspeclist(data)
console.log("Update children data thành công")
}
catch(err){console.log(err)}
}
update() 

}
 
return(

<div className='Children'>
<button onClick={addNew} style={{borderRadius:"10px",padding:"5px"}}>Thêm mới thông số</button> 
<h1>Nhập thông số cháu</h1>

{shownewspec?<div>
  <select style={{backgroundColor:'gold',color:'black',marginBottom:'5px'}} name='id_parent' onChange={handleChange}>
  <option >Loại thông số kỹ thuật cha</option>
       {listChildren.map((item,index)=>(
            <option key={index} value={item.id_children_spec}>{item.description_vn}</option>
       ))}
  </select>
  <select name='description_vn' onChange={handleChange2}>
    <option>--Chọn thông số--</option>
      {GrandChildrenlist.map((item,index)=><>
     <option value={item.description_vn} /* onClick={()=>handle(index)} */>{item.description_vn}</option></>
    )}
  </select>
  <p>{grandChildren.description_eng}</p>
  
  <input style={{minWidth: "300px",width: "25%"}} name='children_specinfo' placeholder=" viết hoa chữ cái đầu (viết đơn vị vd:mm)" onChange={handleChange}></input> 
  <div><button type='submit' method='post' onClick={handleAdd} style={{color:"red",}}>Thêm loại thông số</button></div>

</div>
:

<div>
<form method="POST">
<select style={{backgroundColor:'gold',color:'black',marginBottom:'5px'}} name='id_parent' onChange={handleChange}>
  <option >Loại thông số kỹ thuật cha</option>
       {listChildren.map((item,index)=>(
            <option key={index} value={item.id_children_spec}>{item.description_vn}</option>
       ))}
  </select>
  <div>
  <input style={{width:"30%"}} name='description_vn' value={grandChildren.description_vn}  placeholder="mô tả tiếng việt" onChange={handleChange}/>
  <input style= {{width:"30%"}} name='description_eng' value={grandChildren.description_eng}  placeholder="mô tả tiếng anh" onChange={handleChange}/>
  <input style={{width:"30%"}} name='children_specinfo' value={grandChildren.children_specinfo}  placeholder="thông tin chỉ số" onChange={handleChange}/>
  </div>
  
  <button type='submit' method='post' onClick={handleAdd} style={{color:"red",}}>Thêm loại thông số</button>
  </form>
  </div>}
  {Error}
{Childrenspeclist.filter(items=>items.children_spec_depth=='2').map((item,index)=>item.id_children_spec==EditId?
<h6>{item.description_vn}/{item.description_eng}: 
  <input value={ChildrenUpdate[0].children_specinfo} onChange={handleChange5}></input><button type='button' onClick={(e)=>handleUpdate(e)}>Update</button></h6>
:
<h6>{item.description_vn}/{item.description_eng}: 
  {item.children_specinfo}<button type='button' onClick={()=>handleDelete(item.id_children_spec)}>Delete</button>
  <button type='button' onClick={()=>handleEdit(index,item.id_children_spec)}>Edit</button></h6>)}

 {/* Childrenspeclist.filter(items=>items.children_spec_depth=='2').map((item.index)=>EditId==item.id_children_spec?<h6>{item.description_vn}/{item.description_eng}: {item.children_specinfo} <button type='button' onClick={()=>handleDelete(item.id_children_spec)}>Delete</button><button type='button' onClick={()=>handleEdit(item.id_children_spec)}>Edyt</button></h6) */}
 

</div>
)}
