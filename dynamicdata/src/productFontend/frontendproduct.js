import { useParams } from "react-router-dom";
import './frontendproduct.css'
import { button, Element } from 'react-scroll';
import PostsforProduct from "./frontendpost";
import CarouselHeaderdemo from './carouselheaderproductdemo';
import InfoandCalculation from "./calculateRegistration";
const domain=process.env.REACT_APP_Domain
const { useState,useEffect } = require("react");

export default function CarsProduct(){
const [listParent,setListParent]=useState([])
const [Error,setError]=useState(null)
const [Errorchild,setErrorchild]=useState(null)
 const [listChildren,setListChildren]=useState([])
const [showSpecs, setShowSpecs] = useState(false);
const [PriceColor,setPriceColor]=useState(0)


       const param=useParams()//id:"25",namecar:'vf2
       const a=useParams()

useEffect(()=>{

//try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch(`${domain}/api/titles`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListParent(data)
} 
catch(err){setError(err.message)}
 
 }
 
fetchCarsintro()
    },[param.id])   
const speclisturl=`${domain}/api/products/title/specifilist/${param.id}` 
useEffect(()=>{
//try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch(speclisturl);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListChildren(data)
} 
catch(err){setErrorchild(err.message)}
 
 }
 
fetchCarsintro()},[param.id])


return (
<div >
  <div className="container-infoproduct">
<div className="container-infoproduct-img"><CarouselHeaderdemo setColorPrice={setPriceColor}  idproduct={param.id}/></div>
<div className="container-infoproduct-price"><InfoandCalculation priceofcolor={PriceColor} id_product={param.id}/></div>
</div>
<div className='section-btn-specs-1'>
  <button  className="btn-specs-1" onClick={() => {setShowSpecs(!showSpecs)}}>
        Thông số kỹ thuật 
      </button>
      <div style={{fontWeight:'650',fontSize:'24px',fontFamily:"'Nunito', sans-serif",color:'blue',fontStyle:'italic'}}>{param.namecar.toUpperCase()}</div>
      </div>
 {showSpecs&&  
    
<div  className='table1product'>
{listParent.map((parent)=><div><h4 className='title-product'>{parent.description}/{parent.name}</h4>
{listChildren.filter((child)=>child.children_spec_depth===1&&child.id_parent===parent.id_specif).map(children=><div className="children"><h3 className="Titlechildren">{children.description_vn}</h3>{
children.children_specinfo===null?listChildren.filter(grandchilds=>grandchilds.children_spec_depth===2&&grandchilds.id_parent===children.id_children_spec).map(grandchild=><div className="grandchild"><h3 className="titlegrandchild">{grandchild.description_vn}</h3><h3 className="info_grandchild">{grandchild.children_specinfo}</h3></div>):
<h3 className="info_children">{children.children_specinfo}</h3>}



</div>)}
</div>)}
</div>

}
<PostsforProduct   id_product={param.id}/>

    </div>)}


    /* {listChildren.filter(item =>item.children_specinfo===null).map(item=><h1>{item.description_vn}</h1>)} */