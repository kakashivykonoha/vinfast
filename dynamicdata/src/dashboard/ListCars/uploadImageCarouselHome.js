import moment from 'moment';
import { useEffect,useState } from "react";
import { IoIosSend } from "react-icons/io";
import './uploadimagecarouselhome.css'
import { RiDeleteBin5Line } from "react-icons/ri";
import { useRef } from 'react';
export default function HomeImagesCarousels(){
    const [listImg,setListImg]=useState([])
    const [ErrGet,setErrGet]=useState(false)
    const [File,setFile]=useState('')
    const [error,seterror]=useState(null)
    const [selecthomeslider,setselechomeslider]=useState(null)
    const [XY,setXY]=useState({X:0,Y:0})
    const [isDragging, setIsDragging] = useState(false);
    const [AbsoluteXY,setAbsolutelyXY]=useState({X:0,Y:0})
  const [editData, setEditData] = useState(null)
const domain=process.env.REACT_APP_Domain
const date=moment(Date.now()).format("YYYY-MM-DD")    
const ContainerDrop = useRef();
const ContainerMove=useRef()


const handleChangeEdit=(e,id_slider)=>{
     setListImg(listImg.map(item=>item.id_slider==id_slider?{...item,[e.target.name]:e.target.value}:item)) 
const Filter=listImg.filter(item=>item.id_slider==id_slider)
const editDataTemporary={id_slider:id_slider,title:Filter[0].title,Link_Navigate:Filter[0].Link_Navigate}    
     setEditData({...editDataTemporary,[e.target.name]:e.target.value})
}
const handleUpdate = async (id) => {
    if(!editData.title&&!editData.Link_Navigate) return
    try {
        const res = await fetch(`${domain}/api/uploadslider`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(editData)
        })

        if (!res.ok) throw new Error('Update thất bại')

        const data = await res.json()

        setListImg(data)
/*         setEditId(null) */

        alert('Cập nhật thành công')
    } catch (err) {
        console.log(err)
        alert('update thất bại')
    }
}
const handleupdatecoor = async (id,xy) => {
    
    try {
        const res = await fetch(`${domain}/api/uploadslider/coortitle/${id}`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(xy)
        })

        if (!res.ok) throw new Error('Update thất bại')

        const data = await res.json()

        setXY(data)
/*         setEditId(null) */

        alert('Cập nhật thành công')
    } catch (err) {
        console.log(err)
        alert('update thất bại')
    }
}
useEffect(()=>{
//try catch để block error
const fetchImg= async()=> {try {
const res= await fetch(`${domain}/api/uploadslider`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
console.log(res.error)
    const data=await res.json()
setListImg(data)
} 
catch(err){setErrGet(err.message)
}
 
 }
 fetchImg()
    },[])
const handleFile=(e)=>{setFile(e.target.files[0])}
const handleSubmit=(e)=>{
        e.preventDefault()
        const fd=new FormData
        fd.append("singlephoto",File)
        fd.append('Date',date)      

        const setting={
            enctype:"multipart/formdata",
            method: 'POST',
            body:fd }
    const sendImg=async ()=>{try {const res= await fetch(`${domain}/api/uploadslider`,setting)


if(res.status==='404') throw new Error("Không tôn tại server")
if(res.status==='500') throw new Error('gửi đi nhưng máy chủ không xử lý')

if(!res.ok) throw new Error('Lỗi chưa xác định')
console.log(res.status)
    const data=await res.json()
setListImg(data)
alert('up load thanh cong')
}
catch(error){console.log(error.message)
    seterror(error.message)
}   
}
sendImg()
}
const handledelete=(e)=>{setFile('')}
const handledeleteUploaded=(e,f,g)=>{
const del={ method:"Delete",
   headers:{'Content-Type':'application/json'},
  body:JSON.stringify({id:e,url:f,public_id:g})}

const sendDel=async()=> {try {const res= await fetch(`${domain}/api/uploadslider`,del)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
setListImg(data)
console.log("Xóa data thành công")
}
catch(err){console.log(err)}
}
sendDel() 
}
const handleSelect=(id)=>{
setselechomeslider(listImg.filter(item=>item.id_slider===id)[0])

}
let checkSize=''
if(File&&File.size/1048576>10){checkSize="Ảnh vượt quá dung lượng"}
const handleClickcontainer=(e)=>{
setAbsolutelyXY({X:e.nativeEvent.offsetX,Y:e.nativeEvent.offsetY})
}
const handlemousedown=(e)=>{
    setIsDragging(true)
}
function mouseMove(e){
if(!isDragging) return
const a=AbsoluteXY.X-e.nativeEvent.offsetX
const b=AbsoluteXY.Y-e.nativeEvent.offsetY
/* const newX=e.clientX-e.offsetX
const newY=e.clientY-e.offsetX */
setXY({X:a,Y:b})
 }
function handlemovearea(e){
const a=ContainerMove.current.getBoundingClientRect()
console.log(a)
console.log({X:e.clientX,Y:e.clientY})
}

console.log(XY)
return (
    <div >
<form>

<input type="file" name='avatars' onChange={handleFile}/>
{!checkSize&&<button type='submit' onClick={handleSubmit}><IoIosSend /></button>}
</form>
{error}
<p>Ảnh yêu cầu kích thước 3:2 hoac 16:9</p> 
<p>Ảnh Dưới 10 MB</p> 
{/* <label>Link</label><input type='url'></input>
<label>Title</label><input type='text'></input>
 */}
{File&&<p><img  src={URL.createObjectURL(File)} alt="" style={{height: "150px",width:'250px',padding:'10px'}}/><button onClick={()=>handledelete(File.lastModified)}><RiDeleteBin5Line/></button></p>}
<h3 style={{color:"red"}}>{checkSize}</h3>
<button onClick={()=>setselechomeslider(null)}>Quay lại</button>
<div className="photoUploaded"  
style={{display:'inline-flex',flexDirection:'row', gap:'10px',width:'100%'}}>
    {selecthomeslider?<div onMouseUp={()=>{setIsDragging(false)}} onMouseMove={handleClickcontainer} /* onMouseMove={handlemovearea} */ className='containerImg'    ref={ContainerDrop}><img draggable='false' src={selecthomeslider.Link}></img>
<p  onMouseUp={()=>{setIsDragging(false)}} onMouseDown={handlemousedown}  onMouseMove={mouseMove}  /* onDragEnd={handleDragEnd} */ 
ref={ContainerMove}
draggable={isDragging} style={{top:`${XY.Y}px`,left:`${XY.X}px`}}>{selecthomeslider.title}</p>
<button onClick={()=>handleupdatecoor(selecthomeslider.id_slider,XY)} style={{backgroundColor:'red',color:'white'}}>save</button>
</div>

:
    !ErrGet&&listImg.map(item=><div style={{display:'flex',flexDirection:'column',maxWidth:'25%',gap:'5px'}}>
        <img src={item.Link_resize} onClick={()=>{handleSelect(item.id_slider);
            setXY({X:item.X,Y:item.Y})}} style={{height:'150px',width:'300px'}}/><button onClick={()=>handledeleteUploaded(item.id_slider,item.Link,item.public_id)}><RiDeleteBin5Line/>
        </button>
    <textarea     placeholder='title'name="title" type='text'
                    value={item.title}
                    onChange={(e) => handleChangeEdit(e,item.id_slider)}/>
    <input placeholder='link'  name="Link_Navigate" type='url'
                    value={ item.Link_Navigate} onChange={(e) => handleChangeEdit(e,item.id_slider)}/>
                    <button onClick={handleUpdate} style={{width:'fit-content'}}>Save</button>
    </div>)
    }
</div>
</div>
)
}

