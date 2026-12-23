import { MdDelete } from "react-icons/md";
import { MdModeEditOutline } from "react-icons/md";
import { createContext,useContext, version} from "react"// tạo useContext này để sài
import { SpectitleContext } from "./parent"
import { useParams } from "react-router-dom";
import './updatespecs.css'
import { useEffect, useState} from "react"
import GrandChildren from "./grandchild"
const domain=process.env.REACT_APP_Domain

export default function Children({name}){
 const id_car=useParams()
  const titleSpec=useContext(SpectitleContext)

    const [Children,setChildren]=useState({children_spec_depth:1,description_eng:'',description_vn:'',id_parent:'',children_specinfo:null,id_product:id_car.id})//cái này để set mô tả và tên
    const [listChildren,setListChildren]=useState([])
    const [uniquechildren,setUniquechildren]=useState([])
    const [editId,setEditId]=useState()
    const [sendlistChildren,setsendListChildren]=useState([])
    const [Error,setError]=useState(null)
    const [carlist,setCarList]=useState([])
    const [ChildrenUpdate,setChildrenUpdate]=useState([{id_children_spec:'',children_specinfo:''}])
      const [ChildrenEffect,setChildrenEffect]=useState({children_spec_depth:1,description_eng:"",description_vn:"",id_parent:'',children_specinfo:null})
const [isDisabled,setIsDisabled]=useState([])
const [shownewspec,setShownewspec]=useState(true)
const [PostUpdate,setPostUpdate]=useState([{namecar:'',version:'',price:''}])

useEffect(()=>{
//try catch để block error
const authen={
      headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}

const fetchCarList = async()=> {try {
const res= await fetch(`${domain}/api/checkbox/${id_car.id}`);
/* cái này để phần chọn xe nếu là name thì lấy đúng tên không thì thôi */
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
setIsDisabled(Array(data.length).fill(true))
console.log(carlist)
setCarList(data.filter(item=>item.id!=id_car.id))
} 
catch(err){console.log(err.message)
  setError(err.massage)
}
}
fetchCarList()

const speclisturl=`${domain}/api/products/title/specifilist/${id_car.id}`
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
  //đi lấy option childrent
//try catch để block error
const fetchListchildrenUnique = async()=> {try {
const res= await fetch(`${domain}/api/products/title/specifilistunique`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()


setUniquechildren(data)
} 
catch(err){console.log(err)}
 
 }
 
fetchListchildrenUnique()
    },[])

const handleChange=(e)=>{setChildren({...Children,[e.target.name]:e.target.value}) }

var handleAdd=(e)=>{
    e.preventDefault();
        if(!Children.description_eng&&!Children.description_vn&&!Children.id_parent) return
 
 const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(sendlistChildren.length>1?sendlistChildren:Children)}
 
const sendTitle=async()=> {try {const res= await fetch(`${domain}/api/products/title/specifilist`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()

alert("Gửi data thành công")
}
catch(err){
  setError(err.message)}
}
sendTitle()
setTimeout(()=>window.location.reload(),1500) 
//để trần nó chạy nhanh quá chưa kịp gửi data
} 

    const handleChange2=(e)=>{
const selected = uniquechildren.find(
        (item) => item.description_vn === e.target.value
      )
      setChildren((prev) => ({
        ...prev,
        description_vn: e.target.value,
        description_eng: selected.description_eng,
        id_parent: selected.id_parent,
      }))
    
    }


     
const addNew=()=>{setShownewspec(!shownewspec)}

const handleDelete=(x)=>{

 const del={ method:"Delete",
   headers:{'Content-Type':'application/json'},
  body:JSON.stringify({id:x})}

  const sendDelchild=async()=> {try {const res= await fetch(`${domain}/api/product/title/specifilist/${id_car.id}`,del)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
setListChildren(data)
const data=await res.json()


alert("Xóa data thành công")
}
catch(err){alert(`Không thể xóa được ${err.massage}`)}
}
sendDelchild() 
setTimeout(()=>window.location.reload(),1500)
}

const handleChange3= (e,index)=>{
const ischecked= e.target.checked
 const a={id_product:e.target.value,...ChildrenEffect}
 setIsDisabled(isDisabled.map((item,i)=>(i===index?item=!ischecked:item)))
 ischecked?setsendListChildren([...sendlistChildren,a]):setsendListChildren(sendlistChildren.filter(item=>item.id_product!=e.target.value))
}
// đoạn này hình như vướng lỗi trong cùng 1 hàm ko thể update đk
const handleChange4=(e,id_prod)=>{
  var b=id_prod
  var a=e.target.value
  setsendListChildren(sendlistChildren.map(item=>(
    item.id_product==b?{...item,children_specinfo:a}:item)))
  }
const handleEdit=(index,id)=>{
setEditId(id)
setChildrenUpdate([{children_specinfo:listChildren.filter(childs=>childs.children_spec_depth==1)[index].children_specinfo,id_children_spec:id}])
}

const handleChange5=e=>{
  const a={...ChildrenUpdate[0],children_specinfo:e.target.value}
  setChildrenUpdate([a])}

const handleUpdate=(e)=>{
e.preventDefault();
const updatechild={ method:"PUT",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify(ChildrenUpdate)}

const update=async()=> {try {const res= await fetch(`${domain}/api/product/title/specifilist/${id_car.id}`,updatechild)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");

const data=await res.json()
setEditId()
setListChildren(data)

}
catch(err){alert('không sửa được ${err.message}')}
}
update() 

}


return(

<div className='Children'>
<button onClick={addNew} style={{borderRadius:"10px",padding:"5px"}}>Thêm mới thông số</button>  
<h1>Nhập thông số con</h1>
{shownewspec?<div>
<form>
  <select name='description_vn'  onChange={handleChange2}>
    <option>--Chọn thông số--</option>
      {uniquechildren.map((item,index)=>
     <option  value={item.description_vn}>{titleSpec.filter(titles=>titles.id_specif===item.id_parent).map(title=><>{title.description}</>)}: {item.description_vn}</option>
    )}
  </select>
  <p>{Children.description_eng}</p>
  <input style={{minWidth: "300px",width: "25%"}} onChange={handleChange}  name='children_specinfo' placeholder="viết hoa chữ cái đầu (viết đơn vị vd:mm" ></input><span><button type='button' onClick={()=>{setsendListChildren([Children]);setChildrenEffect({...ChildrenEffect,id_parent:Children.id_parent,description_eng:Children.description_eng,description_vn:Children.description_vn})}}>Lưu tạm</button></span>
{carlist.map((item,index)=><div><input  name="id_product" disabled={sendlistChildren.length===0}   type='checkbox' value={item.id} onChange={(e)=>handleChange3(e,index)}></input><label>{item.namecar}-{item.version}</label> <input onChange={(e)=>handleChange4(e,item.id)} placeholder="viết hoa chữ cái đầu (viết đơn vị vd:mm" name='children_specinfo' disabled={isDisabled[index]} style={{width:"60%"}}></input></div>)}

</form> 
<button type='submit' method='post' onClick={handleAdd} style={{color:"red",}}>Thêm loại thông số</button>
</div>
  :
<form method="POST">

  <input name='description_vn' value={Children.description_vn}  placeholder="mô tả tiếng việt" onChange={handleChange}/>
  <input name='description_eng' value={Children.description_eng}  placeholder="mô tả tiếng anh" onChange={handleChange}/>
  <input name='children_specinfo' value={Children.children_specinfo}  placeholder="thông tin chỉ số" onChange={handleChange}/>
  <select style={{backgroundColor:'yellow',color:'Black'}} name='id_parent' onChange={handleChange}>
  <option >Loại thông số kỹ thuật</option>
       {titleSpec.map((item,index)=>(
            <option key={index} value={item.id_specif} >{item.name}</option>
       ))}
  </select>
  <button type='submit' method='post'  onClick={handleAdd} style={{color:"red",}}>Thêm loại thông số</button>
  </form>} {/* đây mới là xong cái form này */}

  <div className="listspecification">{listChildren.filter(childs=>childs.children_spec_depth==1).map((item,index)=>
  (item.id_children_spec==editId?
  <h5 style={{display:"flex"}}>
    {item.id_parent} | {item.description_vn}/{item.description_eng} <input  value={ChildrenUpdate[0].children_specinfo} onChange={handleChange5} ></input>  
  <button className='buttonupload' onClick={(e)=>handleUpdate(e)}>Upload</button></h5>
  :
  <>
  <h5 style={{display:"flex"}}>
{item.id_parent} |{item.description_vn}/ {item.description_eng} :  {item.children_specinfo===null? <div style={{ border: '2px solid black', width:"10%" }}>{"Null"}</div>
    :
  <div>  {item.children_specinfo}</div> }
  <button className="buttondelete" type='button' onClick={()=>handleDelete(item.id_children_spec)}><MdDelete /></button>
  <button   className='buttonedit' onClick={()=>handleEdit(index,item.id_children_spec)}><MdModeEditOutline/></button>
  </h5>
  </>))}
  </div>
    
    
{/*   
    {item.description_vn}/{item.description_eng}:{item.children_specinfo===null? <div style={{ border: '2px solid black', width:"10%" }}>{"Null"}</div>
    :
    item.children_specinfo}   <button type='button' onClick={()=>handleDelete(item.id_children_spec)}><MdDelete /></button>
  <button onClick={(index)=>handleEdit(index,item.id_children_spec)}><MdModeEditOutline/></button></h5>)
  


{item.description_vn}/{item.description_eng} <input value={childrenUpdate[0].children_specinfo}></input>  
  <button onClick={()=>handleEdit(item.id_children_spec)}>Upload</button></h5>
 */}


<GrandChildren Childrenspeclist={listChildren} setChildrenspeclist={setListChildren}  Childrenspeclistopen={uniquechildren} id={id_car.id}/>


</div>
)}
