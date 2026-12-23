import { useEffect,useState } from "react";
import './classifycolor.css'
import { FaArrowCircleUp } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
export default function ClassifyColor({id,listImg}){
    const [color,setcolor]=useState([])
    const [info,setinfo]=useState({Color:'',Version:'',addmoney:''})
const [listing,setlisting]=useState([''])
const [File,setFile]=useState()
const [loading,setLoading]=useState()
const [Listclassify,setListclassify]=useState([])
const [error,setError]=useState(false)
const [Error1,setError1]=useState(null)
const [update,setupdate]=useState({description:'',available:'',name_color:''})
const [moneyversion,setmoneyversion]=useState({})
const domain=process.env.REACT_APP_Domain
useEffect(()=>{
    
  const fetchInventory=async()=>{
        try{
            const res=await fetch(`${domain}/api/uploadimagebycolor/${id}`)
            if(!res.ok) throw new Error ('Không trả về dữ liệu')
        const data= await res.json()
  setListclassify(data)    
  }
    catch(err){setError1(err.message)}
        }
    const fetchColor=async()=>{
        try{
            const res=await fetch(`${domain}/api/colors`)
            if(!res.ok) throw new Error ('Không trả về dữ liệu')
        const data= await res.json()
    setcolor(data)
            }
    catch(err){setError(err.message)}
        }
     fetchColor()
     fetchInventory()
},[])
const handleColor=(e)=>{
    setinfo({...info,Color:e.target.value})
}
const handleChange=(e)=>{
    setinfo({...info,[e.target.name]:e.target.value})
}
const handleFile=(e)=>{
    setFile(e.target.files[0])
}

const handleSubmit=(e)=>{
    e.preventDefault()
    const formdata=new FormData()
formdata.append('singlephoto',File)
formdata.append('available',1)
formdata.append('Version',info.Version)
formdata.append('name_color',info.Color)
formdata.append('money',info.addmoney)
 const sendImg = async ()=>{try {const res= await fetch(`${domain}/api/uploadimagebycolor/${id}`, {
             method: 'POST',
             body:formdata } )
if(!res.ok){ throw new Error ('Gửi ảnh thất bại')}
const data=await res.json()
alert('thêm ảnh thành công')
setListclassify(data)
setFile()}
catch(error){console.log(error.message)}
}
sendImg()
}


 const handleDelete = async (idarraylistphoto) => {
  try {
    const res = await fetch(
      `${domain}/api/uploadimagebycolor`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idarraylistphoto
        })
      }
    );

    if (!res.ok) {
      throw new Error("Xóa thất bại");
    }

    setListclassify(prev =>
      prev.filter(
        item => item.idarraylistphoto !== idarraylistphoto
      )
    );

  } catch (error) {
    console.log(error);
  }
};
 const handlePut = async (idimg) => {
  try {
    const res = await fetch(
      `${domain}/api/uploadimagebycolor/moneyversion/${idimg}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify([moneyversion,id])
      }
    );

    if (!res.ok) {
      throw new Error("Xóa thất bại");
    }
    const data=await res.json()
setListclassify(data)
   alert('chỉnh sửa thành công')
  } catch (error) {
    console.log(error);
  }
}; 

const handlechangeDescripton=(e,id)=>{
/* const [update,setupdate]=useState({idarraylistphoto:'',description:'',available:''}) */
setupdate({...update,idarraylistphoto:id,description:e.target.value})
setListclassify(Listclassify.map(item=>(item.idarraylistphoto==id?{...item,description:e.target.value}:item)))
}
const handleChangeavailable=(f,idcolor)=>{
const check=f.target.checked
const sendavailable = async ()=>{try {const res= await fetch(`${domain}/api/uploadimagebycolor/${id}`, {
             method: 'PUT',
             headers:{'Content-Type':'application/json'},
              body:JSON.stringify({check,idcolor})})
if(!res.ok) throw new Error ('Can update available')
const data=await res.json()
console.log(data)
setListclassify(data)}

catch(error){console.log(error.message)}
}
sendavailable()


}
console.log(info)
const handleversion=(e,id)=>{
setListclassify(Listclassify.map(item=>item.idarraylistphoto==id?({...item,Version:e.target.value}):item))
setmoneyversion({...moneyversion,Version:e.target.value})
}
const handlExtraMoney=(e,id)=>{
setListclassify(Listclassify.map(item=>item.idarraylistphoto==id?({...item,addmoney:e.target.value}):item))
setmoneyversion({...moneyversion,addmoney:e.target.value})
}
return(
    <div>
    
     <form method='post' className="formColor" >
    <input type="file" name="singlephoto" onChange={handleFile}/>
   <div style={{display:"flex",flexDirection:'column',gap:'5px'}}>    <input placeholder="loại xe nếu có: vf7 trần kính" id='description' type="text" name="Version" onChange={handleChange}/>
    
  {!error&&<select name='Color' onChange={handleColor}>
            <option>Chọn màu</option>
        {color.map(item=>(<option value={`${item.color_vn}-${item.color_en}`}>{item.color_vn} {item.color_en}</option>))
        }
        </select>}
    
  
</div >
    <div style={{display:"flex",gap:"5px",flexDirection:"column"}} ><input onChange={handleChange} name='addmoney' type='number' placeholder="money"></input>
     <button onClick={handleSubmit}>Thêm</button>
     </div>
        </form>
  {File&&
<img src={URL.createObjectURL(File)} alt="" style={{height: "150px",width:'250px',padding:'10px'}} />}      
  <div className="Listinventorycolors">
  {!Error1&&Listclassify.map(item=>
  
  <div className="inventorycolors">
<div><img src={item.Link}/></div>
<div>{item.name_color}</div> 
<div><p style={{fontWeight:"bold"}}>  Sẵn xe: <input type="checkbox" checked={item.available==1} onChange={(f) =>handleChangeavailable(f,item.idarraylistphoto) }></input></p></div>
<div><input type='text' value={item.Version} onChange={(e)=>handleversion(e,item.idarraylistphoto)}/></div>
<div><input value={item.addmoney} type='number' onChange={(f)=>handlExtraMoney(f,item.idarraylistphoto)}/></div>
<div> <button type='submit' className="buttonedit" onClick={() => handlePut(item.idarraylistphoto)}> <FaArrowCircleUp/></button>
<button className="buttondelete" onClick={() => handleDelete(item.idarraylistphoto,item.Link)}> <MdDelete/></button>
</div>
</div>)}
</div>
    </div>
)
}

/* const handleChangeavailable = async (idarraylistphoto, checked) => {
  const available = checked ? 1 : 0;

  try {
    const res = await fetch(
      "http://localhost:8000/api/uploadimagebycolor",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idarraylistphoto,
          available
        })
      }
    );

    if (!res.ok) {
      throw new Error("Update thất bại");
    }

    setListclassify(prev =>
      prev.map(item =>
        item.idarraylistphoto === idarraylistphoto
          ? { ...item, available }
          : item
      )
    );

  } catch (error) {
    console.log(error);
  }
}; */