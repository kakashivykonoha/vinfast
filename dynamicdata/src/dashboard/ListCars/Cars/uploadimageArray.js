
import { RiDeleteBin5Line } from "react-icons/ri";
import ClassifyColor from "./classifycolor";
import { useState,useEffect } from "react"
const domain=process.env.REACT_APP_Domain
function FileUploadArray({id}){
    const [ListImg,setListImg]=useState([''])    
    const [file,setFile]=useState([])
        const [errSend,setErrorsend]=useState(null)

useEffect(()=>{
//try catch để block error
 const fetchImg = async()=> {try {
const res= await fetch(`${domain}/api/uploadlistproduct/${id}`);
if(!res.ok ) throw new Error ("Không có dữ liệu ảnh trả về")
const data=await res.json()
setListImg(data)
} 
catch(err){console.log(err)}
}
fetchImg()
},[])
        const handleFile=e=>{
            if(e.target.files){
            
            setFile([...file,e.target.files[0]])
}}
           // tạo new form data

    // Note: Use 'files[]' if your backend (like PHP) expects an array syntax


const handleUpload=(e)=>{
    e.preventDefault()
    setErrorsend(null)
const formdata = new FormData()
 // là 1 object
 file.forEach(item=>formdata.append('arraylist',item))
/* for (var pair of formdata.entries()){
    console.log(pair[0])
} */

const sendListImage = async ()=>{try {const res= await fetch(`${domain}/api/uploadlistproduct/${id}`, {
             method: 'POST',
             body:formdata,
             enctype:"multipart/formdata"
        })
       if (!res.ok) {
            throw new Error(`Upload thất bại: HTTP ${res.status}`);}
console.log(res)
const data2=await res.json()
console.log(data2)
alert('thêm ảnh thành công')
setListImg(data2)

setFile([])
}
catch(error){console.log(error.message)
            setErrorsend(error.message)
     }
    }
    
sendListImage()
 
}

const handleDelete=(e)=>{
    setFile(file.filter(item=>item.lastModified!==e))
}

const handleDeleteServer = async (idarraylistphoto, public_id) => {
    console.log(idarraylistphoto)
    console.log(public_id)
  try {
    const res = await fetch(`${domain}/api/uploadlistproduct/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idarraylistphoto,
        public_id,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Xóa ảnh thất bại");
    }

    setListImg(data);

    alert("Xóa ảnh thành công");
  } catch (error) {
    console.error("Lỗi xóa ảnh:", error);
    alert(error.message);
  }
};


return (<div>        
<p>File Upload List Photos</p>
<form method="post" >
<input type='file' name='arraylist' onChange={handleFile} />
 <button type='submit' onClick={handleUpload}>Submit</button>
</form>
<p>{errSend&& <div>{errSend}</div>}</p>
<div>{file&&file.map(item=>
    <><img src={URL.createObjectURL(item)} alt="" style={{height: "150px",width:'250px',padding:'10px'}} /><button onClick={()=>handleDelete(item.lastModified)}><RiDeleteBin5Line/> </button></>)}
    </div>
{ListImg.map(item=><><img src={item.Link} alt="Ảnh xe" style={{height: "100px",width:'100px',padding:'10px'}}></img>
<button onClick={()=>handleDeleteServer(item.idarraylistphoto,item.public_id)}><RiDeleteBin5Line/> </button></>)}
  <ClassifyColor id={id} listImg={ListImg}/>       
    </div>)

}
export default FileUploadArray