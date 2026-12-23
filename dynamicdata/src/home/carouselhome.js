import React, { useEffect, useState } from "react";
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from "embla-carousel-react";
import './carouselhome.css'
import { useRef } from "react";
const domain=process.env.REACT_APP_Domain
export function EmblaCarousel() {
  const [emblaRef,emblaApi] = useEmblaCarousel({ loop: false }, [Autoplay()]);
  const [Listimg,setListImg]=useState([])
  const [ErrGet,setErrGet]=useState(false)
  const [XY,setXY]=useState({X:0,Y:0})
    const [scrollSnaps, setScrollSnaps] = useState([])
const ContainerDrop = useRef();
    useEffect(()=>{
//try catch để block error
const fetchImg= async()=> {try {
const res= await fetch(`${domain}/frontend/homeslider`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListImg(data)
} 
catch(err){setErrGet(err.message)
} }
 
fetchImg()
    },[])
useEffect(() => {
    if (!emblaApi) return
    emblaApi.plugins().autoplay?.play()
  }, [])



  return (
  <div className="embla_home">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
              {!ErrGet&&Listimg.map(item=><div key={item.Y} className="embla__slide"><img src={item.Link}></img>
       {item.title&&<mark  style={{top:`${item.Y}px`,left:`${item.X}px`}} >
        {item.title}</mark>}{item.Link_Navigate&&<a draggable="true" href={item.Link_Navigate} className="findingmore">Tìm hiểu thêm</a> }
          
          </div>)}  </div>
</div>
</div>)}