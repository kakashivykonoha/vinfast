import { useEffect, useState } from "react"
import moment from 'moment';
import './promotion.css'
import { MdDeleteOutline } from "react-icons/md"
const domain=process.env.REACT_APP_Domain
export default function Promotion({id_product}){
    const [listpromotion,setListpromotion]=useState([])
    const [error,seterror]=useState('')
    const [error1,seterror1]=useState('')
    const [error2,seterror2]=useState('')
    const [loading,setLoading]=useState(true)
    const [ShowSelect,setShowSelect]=useState(true)

    const [ListpromotionProduct,setListpromotionProduct]=useState([])
    const [AddPromotion,setAddPromotion]=useState({product_id:id_product,name_promotions:'',info_name:'',category:'',active:1})
const [showCreate,setshowCreate]=useState(true)
  

  useEffect(()=>{

//try catch để block error
 
const fetchPromotion = async()=> {try {
const res= await fetch(`${domain}/api/promotions`);
/* cái này để phần chọn xe nếu là name thì lấy đúng tên không thì thôi */
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
const newData=data.map((item,index)=>({...item,id:index}))
console.log(newData)
setListpromotion(newData)

setLoading(false)
} 
catch(err){console.log(err.message)
  seterror(err.massage)
  setLoading(false)
}}
const fetchPromotionProduct = async()=> {try {
const res= await fetch(`${domain}/api/promotions/${id_product}`);
/* cái này để phần chọn xe nếu là name thì lấy đúng tên không thì thôi */
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListpromotionProduct(data)

} 
catch(err){console.log(err.message)
  seterror1(err.massage)
  
}}
fetchPromotion()
fetchPromotionProduct()
},[])

const handleChange1=(e)=>{
setAddPromotion(prev=>({
    ...prev,
    
    [e.target.name]:e.target.value,
    
    
}))    
}
const handleChange2=(e)=>{
    const selected=listpromotion.find(
        (item)=>item.id==e.target.value
    )
 console.log(selected)   
 setAddPromotion(prev=>({
...prev,
name_promotions:selected.name_promotions,
category:selected.category,
info_name:selected.info_name
}))
}

const Create=(e)=>{
    e.preventDefault()
        console.log(!AddPromotion.category)
    if(!AddPromotion.name_promotions||!AddPromotion.category) return

    const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(AddPromotion)}
 const sendNewPromotion= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListpromotionProduct(data)

}
catch(err){
  seterror2(err.message)
}}
sendNewPromotion()
} 
 const handleActive=(f,id_promotion)=>{
const active=f.target.checked?1:0
const selected=ListpromotionProduct.find(item=>item.id===id_promotion)
const update=({...selected,active:active})  

    const setting={
    method:"PUT",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({update})}
 const sendActive= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListpromotionProduct(data)
}
catch(err){
 console.log(err)
}}
sendActive()
}
 const handleInfo=(f,id_promotion)=>{

const selected=ListpromotionProduct.find(item=>item.id===id_promotion)

const update=({...selected,info_name:f.target.value})
const id=id_promotion 
    const setting={
    method:"PUT",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({update})}
 const sendInfo= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListpromotionProduct(data)
}
catch(err){
 console.log(err)
}}
sendInfo()


}
const handleCategory=(f,id_promotion)=>{
const info_name=f.target.value   
if(!info_name) return
const selected=ListpromotionProduct.find(item=>item.id===id_promotion)


const update=({...selected,category:f.target.value})
    const setting={
    method:"PUT",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({update})}
 const sendCategory= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListpromotionProduct(data)
}
catch(err){
 console.log(err)
}}
sendCategory()

}
const handleLevel=(f,id_promotion)=>{
 
if(!f.target.value) return
const selected=ListpromotionProduct.find(item=>item.id===id_promotion)


const update=({...selected,level:f.target.value})
    const setting={
    method:"PUT",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({update})}
 const sendLevel= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListpromotionProduct(data)
}
catch(err){
 console.log(err)
}}
sendLevel()

}

const handleDelete=(id_promotion)=>{

    const setting={
    method:"delete",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id_promotion,id_product})}
 const sendDelete= async()=> {try {const res= await fetch(`${domain}/api/promotions`,setting)
if(!res.ok) throw new Error("Chưa xóa được");
const data=await res.json()
setListpromotionProduct(data)
}
catch(err){
 console.log(err)
}}
sendDelete()


}

const Listlevel=[0,0,1,2,3]
const show=()=>{setshowCreate(!showCreate)}
console.log(ListpromotionProduct.map(i=>i.category).filter((Item,index,arr)=>arr.indexOf(Item)===index))

    return (
<div>
    <h1>Promotion</h1>
    <button onClick={show} style={{marginBottom:"10px",borderRadius:'10px'}}>Thêm ưu đãi mới</button>
    <p>0 tích xong không ảnh hưởng ô khác</p>
    <p>1   là level chỉ tích được 1 cái trong category </p>
    <p>2  là level chỉ tích được 1 cái trong list category</p>
    <p>3  là level khi 2 kích hoạt nó vẫn active được </p>
    {!showCreate&&<form className="FormPromotion">
    <p>Tên chương trình</p>   <input name="name_promotions" type='text' onChange={handleChange1}/>
    <p>Thông tin chương trình</p>   <input name="info_name" type='number' placeholder="số tiền/ phần  %" onChange={handleChange1}/>
    <h5>Category</h5>
    <button type='button' onClick={()=>setShowSelect(!ShowSelect)}>Create Category</button>
{!ShowSelect?
<input name="category" type='text' placeholder="Owned Vinfast" onChange={handleChange1}></input>
:
<select name='category' onChange={handleChange1} >{listpromotion.map(Items=>Items.category).filter((Item,index,arr)=>arr.indexOf(Item)===index).map(item=><option  value={item}>{item}</option>)}</select>
}
   
    <button  type='submit' onClick={Create}>Create</button>
    </form>}


{/* <p>Chương trình</p><input type='text'></input>
 <p>Ưu đãi % or VNĐ</p><input type='number'></input> */}
    {loading&&<div>.....Loading</div>}
    {error&&<>{error}</>}
   
    {!error&&!loading&&
    <div className="addpromotion">
   <select onChange={(e)=>handleChange2(e)}>
   <option value=''>Chọn khuyến mãi</option>

    {listpromotion.map(item=><option  value={item.id}>
        {item.name_promotions} {item.info_name}
</option>

)}
</select>
 <button type='submit' onClick={Create}>Add</button>

</div>}
      {error2&&<>{error2}</>}
    {error1&&<>error1</>}
    {!error1&&
    <div className="promotionproduct">
    {ListpromotionProduct.map((item,i,arr)=>
    <div><input type='checkbox' checked={item.active==1} onChange={(f) =>{handleActive(f,item.id)}} ></input>
<span style={{ marginRight: "5px"}}>{item.name_promotions}</span>
<input type='number' value={item.info_name} onChange={(e)=>{handleInfo(e,item.id)}}></input>
<select onChange={(e)=>{handleCategory(e,item.id)}}>
    
{arr.map(Items2=>Items2.category).map((item4,index4)=>index4==0?<option value=''>{item.category}</option>:<option  value={item4}>{item4}</option>)}</select>
<select onChange={(e)=>handleLevel(e,item.id)} >
{/*     <option value={item.level}>{item.level}</option> */}
   {Listlevel.map((item1,index)=>index==0?<option value=''>{item.level}</option>:<option value={item1}>{item1}</option>)}
</select>
<button type='button' className="buttondelete" onClick={()=>{handleDelete(item.id)}}><MdDeleteOutline/></button>

   </div>     )}
  </div>  }
    
    
</div>
        
    )}
    /* console.log(ListpromotionProduct.map(Items=>Items.category).filter((Item,index,arr)=>arr.indexOf(Item)===index)) */