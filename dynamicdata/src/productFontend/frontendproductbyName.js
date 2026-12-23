import { useState,useEffect  } from "react";
import { useParams } from "react-router-dom";
import './productbymodel.css'
import { GetPosts } from "./PostbyName/postbyname";
import ProgramsEC from "./PromotionallEC/ProgramsCarEC";
import { Link, Element } from 'react-scroll';
import InfoandCalculationbyName from './PromotionforCarbyName/PriceCarbyName'
import PromotionProduct from "./Promotion";
import FormPopUp from "../form/formpopup";
import Modalform from "../portal/portalform";
import Contact from "./calculationregistercar/map/map";
const domain=process.env.REACT_APP_Domain
export default function CarsbyName(){
const [ListParent,setListParent]=useState([])


const [Error1,setError1]=useState(null)

const [loading1,setLoading1]=useState(true)

const [listChildren,setListChildren]=useState([])
const [tablespec,setTablespec]=useState({header:[],title:[],namespec:[],child:[],grandchild:[]})
const [Column,setNewColumn]=useState([])
const [PricebyTypeandColor,setPricebyTypeandColor]=useState(0)
const [isOpen, setIsOpen] = useState(false);
const [showSpecs, setShowSpecs] = useState(false);
const [seepopform,setseepopform]=useState({see:false})
const namecar=useParams()  



useEffect(()=>{
const fetchCarsname = async()=> {try {
const res= await fetch(`${domain}/frontend/table/${namecar.namecar}`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
if(res.status==404) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setTablespec({...tablespec,header:data[0],title:data[1],namespec:data[2],child:data[3].filter(item=>item.children_spec_depth==1),grandchild:data[3].filter(item=>item.children_spec_depth==2)})
setListParent(data[1])
setLoading1(false)
} 
catch(err){
    setError1(err.message)
    setLoading1(false) 
}
}
fetchCarsname()

setPricebyTypeandColor(0)},

[namecar.namecar])
console.log(namecar.namecar)
const newColumn=tablespec.header.map(item=>tablespec.child.filter(child=>child.id_product==item.id))

 
/*  var handleUniqueNamecars=listChildren.map(item=>({header:`${item.namecar}-${item.version}`}))
const uniqueNamecar=[...new Map(handleUniqueNamecars.map(item => [item.header, item])).values()]

console.log(uniqueNamecar)  */
useEffect(() => {
    const showPopup = setTimeout(() => {
        setIsOpen(true);
    }, 5000);
}, [])

const grid=Array.from(Array(tablespec.header.length+1).keys()).map(item=>(100/(tablespec.header.length+1)).toString()+"%").join(' ')
const local=()=>{localStorage.setItem("seeformpopup",JSON.stringify({see:true}))}
return (
  
<div>
<div style={{marginLeft:'2%'}}><InfoandCalculationbyName info={tablespec.header} setPricebyTypeandColor={setPricebyTypeandColor} 
PricebyTypeandColor={PricebyTypeandColor}
/></div>
<ProgramsEC/>
 <div className="section-btn-specs">
      <button  className="btn-specs" onClick={() => setShowSpecs(!showSpecs)}>
        Thông số kỹ thuật 
      </button>
       </div>
   
{showSpecs&&!loading1&&!Error1&&<div  className="specificationtable">
<table className="tablenamecars" >
<tr>
    <th><h3>Phiên bản </h3></th>
{tablespec.header.map((item,index)=><th ><h5 className="version" > {item.namecar.toUpperCase()}  {item.version ? ` ${item.version.toUpperCase()}` : ''}<div>
    {Number(item.price).toLocaleString()} đồng
    </div></h5></th>)}

</tr >
</table>
<div className='title-product'>{tablespec.title.map((parent,index)=><div><h4 >{parent.description}</h4>
 {tablespec.namespec.filter((item)=>item.id_parent===parent.id_specif)
 .map(children=><div className="childrenname" style={{display:"grid",
    gridTemplateColumns:`${grid}`,gap:'2px'
 }}><h5 >{children.description_vn}</h5>
 {newColumn.map(ver=>ver.filter((child)=>child.description_eng==children.description_eng).map(desc_children=>
 (desc_children.children_specinfo==null?
 <h5 className="infograndchild">{tablespec.grandchild.filter(grandchilds=>grandchilds.id_parent===desc_children.id_children_spec).map(x=><div><div className="desc_grandchild">{x.description_vn} </div>: <div className="info_grandchild">{x.children_specinfo}</div></div>)}</h5>:<h5 className='infochildren'>{desc_children.children_specinfo}</h5>)))}

</div> )}
 </div>
)}</div>
</div>}
<div><GetPosts info={tablespec.header}/></div>

 <Modalform  isOpen={isOpen} onClose={() => {setIsOpen(false)
 ;local()}}>
    <FormPopUp/>
    </Modalform>

</div>)}
 
 
 
 
 
 
 
 
 
 {/* {listChildren.filter(item =>item.children_specinfo===null).map(item=><h1>{item.description_vn}</h1>)} */}
    {/* {children.children_specinfo===null?listChildren.filter(grandchilds=>grandchilds.children_spec_depth===2&&grandchilds.id_parent===children.id_children_spec).
map(grandchild=><div className="grandchild"><h3 className="titlegrandchild">{grandchild.description_vn}</h3>
children.children_specinfo===null?listChildren.filter(grandchilds=>grandchilds.children_spec_depth===2&&grandchilds.id_parent===children.id_children_spec).map(grandchild=><div className="grandchild"><h3 className="titlegrandchild">{grandchild.description_vn}</h3><h3 className="info_grandchild">{grandchild.children_specinfo}</h3></div>)
:
<h3 className="info_children">{children.children_specinfo}</h3>}


*/}