
import moment from 'moment';
import { useEffect, useRef, useState } from "react"
import ReactPlayer from 'react-player'
import './reel.css'
const domain=process.env.REACT_APP_Domain
function Reel(){
        
     
        const [CheckSize,SetCheckSize]=useState('')
          const [Story, setStory] = useState(
    {  type:'',Note:''}
  );   
       const [Storys,setStorys] = useState([])  
   
    const date = moment(new Date()).format('YYYY-MM-DD');
const handleImg=(e)=>{
     const Fileuploaded = e.target.files[0];

setStory({...Story,Fileuploaded,type:'img'})
    
SetCheckSize(Fileuploaded.size/1048576>10?'Ảnh vượt quá dung lượng':'')}
const handleNote=(e)=>{
    setStory({...Story,Note:e.target.value})
}

const handleVideo=(e)=>{
     const Fileuploaded = e.target.files[0];

setStory({...Story,Fileuploaded,type:'video'})
SetCheckSize(Fileuploaded.size/1048576>80?'Video vượt quá dung lượng':'')
}
console.log(Story.Fileuploaded)
console.log(Story)


useEffect(()=>{
     const fetchStorys = async()=> {try {
const res= await fetch(`${domain}/api/reels`);
if(!res.ok ) throw new Error ("Không có dữ liệu ảnh trả về")
const data=await res.json()
console.log(data)
setStorys(data)
} 
catch(err){console.log(err)}
}
fetchStorys()
},[])

//cụm này ban đầu ở trong
const handleUpload=(e)=>{
    e.preventDefault()
    const fd=new FormData();
fd.append("singlephoto",Story.Fileuploaded)
fd.append("Note",Story.Note)
fd.append("date",date)
fd.append("type",Story.type)
 const sendStory = async ()=>{try {const res= await fetch(`${domain}/api/reels/${Story.type}`, {
             method: 'POST',
             body:fd })
if(res.status=="404"){throw new Error("lỗi 404  tài nguyên gửi không tồn tại ")}
if(res.status=="500"){throw new Error("máy chủ không xử lý yêu cầu")}
const data=await res.json()
console.log(data)
setStorys(data)}

catch(error){console.log(error.message)}
}
sendStory()

}
const handleDelete=(e)=>{
    e.preventDefault()

 const sendStory = async ()=>{try {const res= await fetch(`${domain}/api/reels/${Story.type}`, {
             method: 'POST',
             body:''})
if(res.ok) throw new Error ('Not success reel')
const data=await res.json()
console.log(data)
setStorys(data)}

catch(error){console.log(error.message)}
}
sendStory()

}
const handleCheck=(e,id)=>{
    const check=e.target.checked
console.log(check)
 const sendpublic = async ()=>{try {const res= await fetch(`${domain}/api/reels`, {
             method: 'PUT',
             headers:{'Content-Type':'application/json'},
              body:JSON.stringify({check,id})})
if(!res.ok) throw new Error ('Can update public')
const data=await res.json()
console.log(data)
setStorys(data)}

catch(error){console.log(error.message)}
}
sendpublic()

}


console.log(CheckSize)


return (<div style={{display:"flex",flexDirection:"column",width:'70%',borderRadius:'10%',marginLeft:"10%"}}>        
<div style={{backgroundColor:'blue',color:'white',fontWeight:"bold",borderRadius:"10px",margin:'10px',padding:"5px"}}>Upload Ảnh</div>

<input type='file' name='single' accept="image/*"  onChange={handleImg}/>
{Story.Fileuploaded&&Story.type==='img'&&
<img  src={URL.createObjectURL(Story.Fileuploaded)}  onError={()=>SetCheckSize('không đúng định dang File')} alt=" " style={{height: "150px",width:'250px',padding:'10px'}} />}
<p>Ảnh dưới 10 mb</p>
 <div style={{backgroundColor:'blue',color:'white',fontWeight:"bold",borderRadius:"10px",margin:'10px',padding:"5px"}}>Upload Video</div>
 <input type='file' accept="video/*"  name='video' onChange={handleVideo}/>
    <p>Video dưới 80 mb</p>
    <h4 style={{color:"red"}}>{CheckSize}</h4>
   <p>Mô tả tin:</p>
   <textarea disabled={!Story.Fileuploaded} row='3' onChange={handleNote}></textarea>

  {!CheckSize&&Story.Fileuploaded&&<button style={{borderRadius:"10px"}} disabled={!Story.Fileuploaded} type='submit' onClick={handleUpload}>Submit</button>}
   <div className="dashboardpost">
   {Storys.map((item) => (
        <div className='storyuploaded' key={item.id}>
          
          {item.type === "img" && (
            <img   src={item.Link} alt={item.Note || ""}
              style={{
                width: "200px",
                height: "150px",
                objectFit: "cover",
              }}
            />
          )}

          {item.type === "video" && (
            <ReactPlayer src={item.Link}
              width="200px"
              height="150px"
              controls
              
            />
          )}
 <h6>{item.Note}</h6>
 <p>Upload: {moment(item.date).format('DD-MM-YYYY')}</p>
  <div>Public: <input type='checkbox' checked={item.public==1} onClick={(e)=>handleCheck(e,item.idReel)}></input></div>    
      </div>
      ))}
      </div>
   
   
   
    </div>
)
}
export default Reel