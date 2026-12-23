import {  useEffect, useState } from "react";
import './postbyname.css'
import ReactQuill from "react-quill-new";
import 'react-quill-new/dist/quill.snow.css';

import { IoMdArrowBack } from "react-icons/io"

const domain=process.env.REACT_APP_Domain
export const GetPosts=({info})=>{
    const [Cards,setCards]=useState([''])
    const [Imgs,setImgs]=useState([''])
    const [Loading,setLoading]=useState(true)
    const [Error,setError]=useState('')
    const [Seepost,setSeepost]=useState([''])
    const [SeeImg,setSeeImg]=useState([''])
       
    const API_Cars=`${domain}/frontend/newsbyname`
    useEffect(()=>{
   const carnames= {method:"post",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(info)} 
const fetchPostcards = async()=> {try {
const res= await fetch(API_Cars,carnames);
if(!res.ok ) throw new Error ("failed to fetch")    
const data=await res.json()

setCards(data[0])
setImgs(data[1])
setError(false)
setLoading(false)
setSeepost([''])
} 
catch(err){
setError(err.message)    
setLoading(false)
}
 }
fetchPostcards()
},[info])

    
const handleSeepost=(id)=>{
    setSeepost(Cards.filter(item=>item.id_post==id))
    setSeeImg(Imgs.filter(item=>item.id_post==id))
}
    return  (

    <div  className="containerpostsbyname">

       <p> {Error&&Error}</p>
     {Seepost[0]?
     <div className="session1seepost">  
       {Seepost.map(item=><div className='seepost'>
        <button onClick={()=>setSeepost([''])}><IoMdArrowBack/> Quay lại</button>
          <div className="seepostavatar"><img src={item.avatar_news}></img></div>
  <ReactQuill style={{color:'blue'}} value={item.desc} readOnly={true} theme="bubble"/>
<div className="containerseeimg">
{SeeImg.length>0&&SeeImg.map(item1=>
<div className="elementcontainerseeimg">
    <img src={item1.img_upload}/>
    <h5>{item1.desc_img&&item1.desc_img}</h5>
</div>
)}

</div>
       </div>)}
       </div>
       :
<div className="session2listposts">
  {info&&!Error&&!Loading&&Cards.map(item=><div className="cardbyname">
<img src={item.avatar_news}/>

<h5>{item.title}</h5>
<button onClick={()=>handleSeepost(item.id_post)}>Xem thêm ↗</button>
</div>)}
</div>}
    </div>


)}