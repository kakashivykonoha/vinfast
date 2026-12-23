import { useParams } from "react-router-dom";
import { useEffect } from "react";
import {  useState } from "react";
import ClassifyColor from "./classifycolor.js";
import { Link } from "react-router-dom";
import Parent from "./parent.js";
import FeatureOutstanding from "./FeatureOutStanding.js";
import './updatespecs.css'
import FileUploadArray from "./uploadimageArray.js";
import Comfort from "./sondescription.js";
import FileUpload from "./uploadimage.js"
import moment from 'moment';
import SonDescription from "./sondescription.js";
import Children from "./children.js";
import GrandChildren from "./grandchild.js";
import Promotion from "./promotion.js";
export default function ComponentA(){
const {id} = useParams();//{id}={id:'25}, id=25

const domain=process.env.REACT_APP_Domain

const [carsintro,setCarsintro]=useState()
const [error,setError]=useState(null)
const [loading,setLoading]=useState(true)
const [Disbled,setDisabled]=useState('true')

 const date = moment(new Date()).format('YYYY-MM-DD'); 

useEffect(()=>{
    const authen={headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}
//try catch để block error

 const fetchCarsintro = async()=> {try {
const res= await fetch(`${domain}/api/product/${id}`,authen);
if(res.status==500 ) throw new Error ("Vui lòng đăng nhập") 
if(!res.ok) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
console.log(data)
setCarsintro(data)
setLoading(false)
} 
catch(err){setError(err.message)
    console.log(err)
    setLoading(false)
}
 
}
fetchCarsintro()
    },[])
const handlechange=(e)=>{
    var a={...carsintro[0],[e.target.name]:e.target.value}
    console.log(a)
setCarsintro([a])
setDisabled(false)

}

const handlechangePrice=(e)=>{
    var b={...carsintro[0],[e.target.name]:e.target.value,Last_update:date}
    console.log(b)
setCarsintro([b])
setDisabled(false)
}

const handleSubmit=(e)=>{
e.preventDefault()


const setting={
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(carsintro[0])}
    
  const updateinfomation=async()=>{ 
   try{ const res= await fetch(`${domain}/api/product/${id}`,setting)
   if(!res.ok) throw new Error("không sửa được dữ liêu")
   const data=await res.json()
    setCarsintro(data[0])
  }
  catch(err){console.log(err)}
}
updateinfomation()
}
console.log(carsintro)
return(<div className="ParentProduct">
<FeatureOutstanding id={id}/>
<div className="container-deal-avatar">   

<div><FileUpload id={id}/></div>
<div className="choosing-promotion"><Promotion id_product={id}/></div>
</div>
<div><FileUploadArray id={id}/></div>
{error&&<>{error}</>}
{loading&&<>...đang loading </>}
{!error&&!loading&&
(<div>
    {carsintro.map((item)=>(
    <form method='post'>

        <p><>Tên xe</><input name='namecar' placeholder="tên xe" value={item.namecar} onChange={handlechange}></input>
        <>Phiên bản</><input name='version' placeholder="phiên bản" value={item.version} onChange={handlechange}></input>
        <>Giá bán</><input type='number' name='price' placeholder="giá bán" value={item.price} onChange={handlechangePrice}></input>
        {item.Last_update&&<>Lần cuối cập nhật giá:{item.Last_update}</>}
        <><button disabled={Disbled} type='submit' onClick={handleSubmit} style={{backgroundColor:'red',color:"whitesmoke",margin:"10px",padding:"5px",borderRadius:'5px'}}>Save</button></>
        
</p>
</form>)
)}
  </div>)  

}
<div>
 
{!error&&<Parent/>}
 
</div>



    </div>)
}
