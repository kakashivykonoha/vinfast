import { useNavigate } from "react-router-dom";
const domain=process.env.REACT_APP_Domain


const { useState } = require("react");
export default function DeclareCar (){
    const Navigate=useNavigate()
  const [card,setCard]=useState({namecar:'',version:'',price:'',internal_name:''})
const handlechange=(e)=>setCard({...card,[e.target.name]:e.target.value})

const handleSubmit= (e)=>{
e.preventDefault()
if(!card.namecar||!card.price) return;

        const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(card)}
    const sendProduct=async()=> {try {const res= await fetch(`${domain}/api/product`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
console.log(data)
alert('them xe moi thanh cong')
}
catch(err){console.log(err.message)
  
}}
sendProduct()
}

console.log(card)
 
return (<>


<form method='post' type='submit' className="form-addproduct" >
<p>Tên xe</p><input name='namecar' placeholder="ex:VFLimogreen viết liền" onChange={handlechange}></input>
<p>Phiên bản</p><input name='version' placeholder="phiên bản" value={card.version} onChange={handlechange}></input>
<p>Giá bán</p><input name='price' placeholder="giá bán" onChange={handlechange}></input>
<p>Tên nội bộ</p><input name='internal_name' placeholder="ex:vfmpv" onChange={handlechange}></input>
<button type='submit' onClick={handleSubmit}>Thêm</button>
</form>

</>
)
}