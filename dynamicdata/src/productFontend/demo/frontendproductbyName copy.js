import { useParams } from "react-router-dom";
import {  useTable } from '@tanstack/react-table'
import './productbymodel.css'

const { useState,useEffect } = require("react");
export default function CarsbyName1(){
const [listParent,setListParent]=useState([])
const [Error,setError]=useState(null)
const [Errorchild,setErrorchild]=useState(null)
 const [listChildren,setListChildren]=useState([])
const namecar=useParams()  

useEffect(()=>{

    //try catch để block error
 const fetchCarsintro = async()=> {try {
const res= await fetch(`http://localhost:8000/api/products/title`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

setListParent(data)
} 
catch(err){setError(err.message)}
 
 }
 
fetchCarsintro()
    },[])   
   const speclisturl=`http://localhost:8000/frontend/${namecar.namecar}` 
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
 
fetchCarsintro()},[namecar.namecar])
var handleUniqueNamecars=listChildren.map(item=>({header:`${item.namecar}-${item.version}`}))
const newArray=[...new Map(handleUniqueNamecars.map(item => [item.header, item])).values()]
const middlewarearray=[{name:"Phiên bản",version:'version'}].concat(uniqueNamecar) 
console.log(uniqueNamecar) 
var handleUniqueList=listChildren.filter(a=>a.children_spec_depth==1).map((item)=>({x:item.description_vn,y:item.description_eng,z:item.id_parent})) 
var UniqueList=[...new Map(handleUniqueList.map(item => [item.y, item])).values()];

const columns=[{header:'Phiên bản'},...newArray]

/* const tabletest=useTable({column:uniqueNamecar,data1:UniqueList,data2:listChildren}) */
/* const {headerGroups}=tabletest */
/* console.log(headerGroups) */
return (
<div>
    <table>
        <thead>
         
      {/*       {tabletest.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>
                {header.isPlaceholder ? null : (
                  <tabletest.FlexRender header={header} />
                )}
              </th>
            ))} 
            </tr>))} */}
        </thead>

    </table>

<table className="tablespecifications">
{/* <tr>
<th><h4>Phiên bản</h4></th>
{uniqueNamecar.map((item,index)=>( 
<th className="version"><h4>{item.name.toUpperCase()}-{item.version.toUpperCase()}</h4></th>)
)}
</tr> */}
{/* <tr >
<th colspan={uniqueNamecar.length+1}>{listParent.map((parent)=><div><h4 className='title-product'>{parent.description}/{parent.name}</h4>
<tr>{UniqueList.filter((child)=>
child.z==parent.id_specif).map((children)=>
<div className="children"><td><h3 className="TitlechildrenbyName">{children.x}</h3></td>
<td>{listChildren.filter(f0=>f0.description_vn==children.x).map(f1=><h3 className="ChildrenbyName">{f1.children_specinfo}</h3>)}</td>

</div>)}</tr>
</div>)}</th></tr> */}
</table>
{listParent.map((parent)=><div><h4 className='title-product'>{parent.description}/{parent.name}</h4>
{UniqueList.filter((child)=>
child.z==parent.id_specif).map((children)=>
<div className="children"><h3 className="TitlechildrenbyName">{children.x}</h3>
{listChildren.filter(f0=>f0.description_vn==children.x).map(f1=><h3 className="ChildrenbyName">{f1.children_specinfo}</h3>)}
</div>)}

</div>)}
{/* {listParent.map((parent)=><div><h4 className='title-product'>{parent.description}/{parent.name}</h4>
{listChildren.filter((child)=>
child.children_spec_depth===1&&child.id_parent===parent.id_specif).map(children=>
<div className="children"><h3 className="Titlechildren">{children.description_vn}</h3>{
children.children_specinfo===null?listChildren.filter(grandchilds=>
grandchilds.children_spec_depth===2&&grandchilds.id_parent===children.id_children_spec).map(grandchild=>
<div className="grandchild"><h3 className="titlegrandchild">{grandchild.description_vn}</h3><h3 className="info_grandchild">{grandchild.children_specinfo}</h3></div>)
:
<h3 className="info_children">{children.children_specinfo}</h3>}



</div>)}
</div>)} */}
    
    </div>)}
    {/* {listChildren.filter(item =>item.children_specinfo===null).map(item=><h1>{item.description_vn}</h1>)} */}