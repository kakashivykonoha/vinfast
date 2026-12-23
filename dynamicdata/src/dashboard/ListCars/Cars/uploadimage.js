import axios from "axios"

import { useEffect, useRef, useState } from "react"
const domain=process.env.REACT_APP_Domain
function FileUpload({id}){
        const [file,setFile]=useState('')
        const [url,seturl]=useState(null)
        const [avatar,setAvatar]=useState([''])
        const handleFile=(e)=>{setFile(e.target.files[0]); }    
        

console.log(file)
useEffect(()=>{
//try catch để block error
 const fetchImg = async()=> {try {
const res= await fetch(`${domain}/api/photo/avatar/${id}`);
if(!res.ok ) throw new Error ("Không có dữ liệu ảnh trả về")
const data=await res.json()
console.log(data)

setAvatar(data)

} 
catch(err){console.log(err)}
}
fetchImg()
},[])

//cụm này ban đầu ở trong
const handleUpload=(e)=>{
    e.preventDefault()
    const fd=new FormData();
fd.append("singlephoto",file)
 const sendAvatar = async ()=>{try {const res= await fetch(`${domain}/api/uploadavatar/${id}`, {
             method: 'POST',
             body:fd } )
if(res.status=="404"){throw new Error("lỗi 404  tài nguyên gửi không tồn tại ")}
if(res.status=="500"){throw new Error("máy chủ không xử lý yêu cầu")}
const data=await res.json()
console.log(data)
alert('upload thành công avatar')
setAvatar(data)
setFile('')}

catch(error){console.log(error.message)}
}
sendAvatar()

}


return (<>        
<div>File Upload Avatar</div>
<form method="post" >
<input type='file' name='single' onChange={handleFile}/>
<button onClick={handleUpload}>Submit</button>
</form>

{file&&
<img src={URL.createObjectURL(file)} alt="" style={{height: "150px",width:'250px',padding:'10px'}} />}
 {<img src={avatar[0].avatar} style={{height: "150px",width:'250px',padding:'10px'}}/>}   
    </>
)
}
export default FileUpload