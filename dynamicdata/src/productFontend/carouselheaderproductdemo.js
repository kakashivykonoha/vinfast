import useEmblaCarousel from "embla-carousel-react";
import './demo.css'
import { useEffect, useState } from "react";
import { FcNext } from "react-icons/fc";
import { FcPrevious } from "react-icons/fc";
import ImagePerview from 'image-perview'
import Autoplay from 'embla-carousel-autoplay'
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
const domain=process.env.REACT_APP_Domain

const CarouselHeaderdemo=({idproduct,setColorPrice})=>{
    const [Img,setImg]=useState([''])
   const [open,setOpen]=useState(false)
  const [Error,setError]=useState(false)
  const [loading,setLoading]=useState(true)
  const [CurrentIndex,setCurrrentIndex]=useState(0)
const [imgLightbox,setimgLightbox]=useState([''])
  console.log(idproduct)//{id_product:25}

  
const handleClick=(e)=>{ }

/*  useEffect(() => {
    if (!emblaApi) return
    emblaApi.plugins().autoplay?.play(1)
  }, [emblaApi]) */
useEffect(()=>{
//try catch để block error
 const fetchcarouselImg = async()=> {try {
const res= await fetch(`${domain}/frontend/img/carousel/${idproduct}`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
  if(res.status==='404' ) throw new Error ("Không có ảnh trả về")
const data=await res.json()

setImg(data)
setCurrrentIndex(0)
setimgLightbox(data)
setLoading(false)
}
 
catch(err){setError(err.message)
    console.log(err)
setLoading(false)
}

}
fetchcarouselImg()
},[idproduct])

const goToPrev = () =>{
    CurrentIndex==0?setCurrrentIndex(0):
    setCurrrentIndex(CurrentIndex-1)}
;
  const goToNext = () => {
    CurrentIndex==Img.length-1?setCurrrentIndex(0):setCurrrentIndex(CurrentIndex+1)
  }
   const handleOpen=(id)=>{
    const selected=imgLightbox.find(item=>item.idarraylistphoto==id)
    
    const newarray=imgLightbox.filter(items=>items.idarraylistphoto!==id)
    newarray.unshift(selected)

    setimgLightbox(newarray)

  setOpen(true)  
  }
  const viewInventory=(id)=>{
   const index=Img.findIndex(item=>item.idarraylistphoto==id)
   setColorPrice(Img.filter(item=>item.idarraylistphoto==id)[0].addmoney?Number(Img.filter(item=>item.idarraylistphoto==id)[0].addmoney):0)
   setCurrrentIndex(index)

  }

return (

<div className="carousel">
     <div className="image-frame">
        <div className="container-prev-next">
    <button className="prev_button" onClick={goToPrev}>
        <FcPrevious/>
      </button>
      <button className="next_button" onClick={goToNext}>
       <FcNext/>
      </button>
      </div>
      <div className="mini-container-images">
    {!loading&&!Error&&Img.map((item,currentIndex)=><div className="mini-images"><img
             src={item.Link} >
</img>

        </div>)}

            </div>     
      <div className="container-images"  style={{translate:`${-100*CurrentIndex}%`}}>
    {!loading&&!Error&&Img.map((item,currentIndex)=><div className="image"><img
             src={item.Link} style={{cursor:"pointer"/* ,translate:`${-100*CurrentIndex}%` */}}
             onClick={()=> handleOpen(item.idarraylistphoto)} 
              
              alt="slider"></img>
   
        </div>)}
        </div>
        
      

      {/* Place your navigation buttons here */}
  

    </div>
  
   <div className="Dot">
{Img.filter(items=>items.color_classification==1).map((item)=><div  onClick={()=>viewInventory(item.idarraylistphoto)}>
  {item.Version&&<p style={{fontSize:'15px',fontWeight:'600'}}>{item.Version}</p>}
  <p style={{fontSize:'12px'}}>{item.name_color}</p>
<p style={{fontSize:"small",color:"red",fontWeight:"bold"}}>{item.available==1&&`sẵn xe`}</p>

</div>)  }


{/*   
>)
<div onClick={()=>setCurrrentIndex(3)}>
    <p >Trắng</p>
    <p>Sẵn xe</p>
    </div>
    <div onClick={()=>setCurrrentIndex(2)}>Xanh</div>
    <div onClick={()=>setCurrrentIndex(1)}>Đỏ</div> */}
  
    </div>
     <Lightbox 
        open={open}
        close={() => setOpen(false)}
        slides={ 
        imgLightbox.map(item=>({src:item.Link}))
        }
      />

    
  </div>
)}

export default CarouselHeaderdemo