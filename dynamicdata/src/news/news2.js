
import React, { useState } from "react";
import "./News2.css";

import Footer from "../home/footer";
import { useEffect } from "react";
import moment from 'moment'
import ReactQuill from "react-quill-new";
import { IoIosArrowRoundBack } from "react-icons/io"
import 'react-quill-new/dist/quill.snow.css';
const domain=process.env.REACT_APP_Domain


export default function News2() {
  const [News, setNews] = useState(['']);
  const [ImgNews,setImgNews]=useState([''])
  const [Loading, setLoading] = useState(true);
  const [Error, setError] = useState(null);
   const [Loading1, setLoading1] = useState(true);
  const [Error1, setError1] = useState(null);
  const [SelectedNews,setSelectedNews]=useState([''])
  const [SelectedImg,setSelectedImg]=useState([''])
  const [PriceGold,setPriceGold]=useState([''])
  useEffect(()=>{
const fetchNews = async()=> {try {
const res= await fetch(`${domain}/frontend/dailynews`)
if(!res.ok) throw new Error ('can not fetch api ')    
const data=await res.json()

setNews(data[0])
setImgNews(data[1])
setLoading(false)
} 
catch(err){setError(err.message)
    setLoading(false)
}}
const fetchGold = async()=> {try {
const res= await fetch(`https://www.vang.today/api/prices`)
if(!res.ok) throw new Error ('can not fetch api ')    
const data=await res.json()

setPriceGold([data])

setLoading1(false)
} 
catch(err){setError1(err.message)
    setLoading1(false)
}}
fetchNews()
fetchGold()
},[])

const handleSelect=(id)=>{
  setSelectedNews(News.filter(item=>item.id_post==id))
  setSelectedImg(ImgNews.filter(item=>item.id_post==id))
}
console.log(PriceGold)
console.log(News)
return (

    <div className="magazine">

{!Error1&&!Loading1&&<div className="goldprice">
  <p>Ngày:{moment(PriceGold[0].date).format("DD/MM/YYYY")}</p>
 
  
  </div>}

      {/* HEADER */}
      <header className="magazine-header">
        <div className="magazine-logo">
          VINFAST <span>NEWS</span>
        </div>
        


      
      </header>
      <div>
{Loading&&<p>....Loading</p>}
{Error&&<p>Xảy ra lỗi {Error} </p>}
  </div>
  <div className="magazine-grid">
    
    {SelectedNews[0]?
    <div className="containerread">
      <div className="buttonback"><button onClick={()=>setSelectedNews([''])}><IoIosArrowRoundBack />Quay lại</button></div>
    {SelectedNews[0]&&SelectedNews.map(item=><div>
<div className="containerheaderReadnew">
   <p style={{fontWeight:'400', color:'green'}}>Đăng ngày: {moment(item.date).format('DD-MM-YYYY')}</p>
<img src={item.avatar_news}/>
<h4>{item.title}</h4>

</div>
<ReactQuill value={item.desc} theme="bubble" readOnly={true}/>
<div class='illustrativeimgnew'>
{SelectedImg.map(item=><div>
  <img src={item.img_upload}/>
  <p>{item.desc_img}</p>
  </div>)}
  </div>




    </div>
  
  )}
    </div>:
    <div className="containerlist">
{!Error&&!Loading&&News.map(item=><div className="magazine-card">
  <div className="card-image">                
     <p>{moment(item.date).format('DD-MM-YYYY')}</p>
      <img src={item.avatar_news} alt={item.title} />
                </div>
  <h4 style={{color:'black'}}>{item.title}</h4>
    <button onClick={() =>handleSelect(item.id_post)}>
                  ĐỌC TIẾP ↗
                </button>
  </div>)}
  </div>}
   </div>
<Footer/>
    </div>
  );
}
