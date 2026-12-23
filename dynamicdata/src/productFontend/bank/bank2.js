import { useState,useEffect,useRef } from "react";
import { CiSquarePlus } from "react-icons/ci"
import { CiSquareMinus } from "react-icons/ci"
import { Tableloan } from "./tableloanoutput";
import ModalBank from "../../portal/portalBank";

import './bankinput.css'

const Banks=[
    {name:'Ngân hàng Techcombank',promotioninteres:8.2},
    {name:'Shinhah bank',promotioninteres:9.7},
    {name:'Tp bank Tiên Phong Bank',promotioninteres:8},
    {name:'VP bank',promotioninteres:8.7},
]

 var Percents=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8] 
 var years= [2,3,4,5,6,7,8]

export default function InterestCalculator2({CarInfo}){
const [loaninput,setloaninput]=useState({
        price:'',
        yearnumber:'', 
        percents:'',
        interes1:'',
        interes2:''
})
const [activeinteres2,setactiveinter2]=useState(true)
const [ShowTable,setShowTable]=useState(false)
/* const [loanoutput,setloanoutput]=useState({listdates:[]}) */
var now = new Date();
const day = now.getDate();
let month = now.getMonth()+1
const year = now.getFullYear()

const handleChangeBank=(e)=>{
    setactiveinter2(false)
    setloaninput({...loaninput,
        interes1:e.target.value,
        interes2:e.target.value,
    })}
const handleInteres=(b)=>{
    
    setloaninput({
    ...loaninput,
    interes1:Banks[Number(b)].promotioninteres,
    interes2:Banks[Number(b)].promotioninteres} )
}
const handleChangeCar=(e)=>{
    setloaninput({...loaninput,
        namecars:e.target.value
    })
}


const handleChangeYear=(e)=>{
    setloaninput({...loaninput,
        yearnumber:e.target.value
    })
}

const handleAdd1=()=>setloaninput({
    ...loaninput,
    interes1:Math.round((Number(loaninput.interes1)+0.1)*100)/100
})
const handleAdd2=()=>setloaninput({
    ...loaninput,
    interes2:Math.round((Number(loaninput.interes2)+0.1)*100)/100
})
//thu them ngoac xem co bi load lai khong
const handleSubtract1=()=>setloaninput({
    ...loaninput,
    interes1:Math.round((Number(loaninput.interes1)-0.1)*100)/100
})
const handleSubtract2=()=>setloaninput({
    ...loaninput,
    interes2:Math.round((Number(loaninput.interes2)-0.1)*100)/100
})
const handleChangeRatio=(f)=>setloaninput({
    ...loaninput,
    percents:Percents[f]
    
})
const handleInteres2=(e)=>
{const a=e.target.value
    setloaninput({...loaninput,interes2:a})
}


const handleSubmit=(e)=>{
    e.preventDefault()
    if(!loaninput.yearnumber||!loaninput.percents) return;

setShowTable(!ShowTable)
}    



        var moneyloan=CarInfo.price*loaninput.percents 

     return(
    <div className="formBank">
<form  onSubmit={handleSubmit}>
      <select id='banks' name='bank'  onChange={handleChangeBank} style={{marginRight:'20px'}} >
         <option  value='' >Ngân hàng</option>
                {Banks.map((a,b)=>(
                    <option onClick={()=>handleInteres(b)}  value={a.promotioninteres}>{a.name} {a.promotioninteres}</option>
   
     ))}
           
            </select>
  
        <select name='yearnumber' onChange={handleChangeYear} value={loaninput.yearnumber}>
        <option value='' >Nhập số năm vay</option>
       {years.map((year,index)=>(
            <option key={index} value={year}>{year} năm</option>
       ))}
       </select>
       

                   <br></br>
       <h2>Giá xe: {CarInfo.price&&CarInfo.price.toLocaleString()} đồng</h2>
       <h2>Số tiền dự kiến vay   </h2>
            <h2>{moneyloan.toLocaleString()} đồng</h2>       
<div className="ChoosePercent">
            <p>Chọn phần trăm vay:</p>
            {Percents.map((e,f)=>(<div>
              <label for='percent'>{e*100} % </label> 
                <input id='percents' onClick={()=>handleChangeRatio(f)} type='radio' name='percents' value={e} />
                </div>
                ))}
                </div>
   <div className="container-interes">           
 <p>Lãi suất cố định</p>
 <div className="interes1">
 <button  type='button' onClick={handleAdd1}><CiSquarePlus /></button>  < input type='number' value={loaninput.interes1} name='interes1'  id='valueinteres1' ></input><button type='button' onClick={handleSubtract1} ><CiSquareMinus/></button>
 {/* chọn kiểu button thì ko bị submit form */}
 </div> 
 
 <p>Lãi suất thả nổi</p>
<div className="interes2">
 </div>
<button type='button' onClick={handleSubtract2}><CiSquareMinus /></button> <input disabled={activeinteres2} value={loaninput.interes2} type='number'    name='interes2' min='5' max='20' step='0.1' onChange={(e)=>handleInteres2(e)}  id="valueinteres2" ></input><button type='button' onClick={handleAdd2}><CiSquarePlus /></button>
<p style={{fontSize:"12px",color:"red"}}>điều chỉnh lãi suất thả nổi biến động trong khoảng 5 tới 20 tối đa phần thập phân thứ nhất</p></div>

 {day}/{month}/{year}
 <p style={{fontSize:"12px",color:"red"}}>Điều kiện vay vui lòng liên hệ <a style={{borderBottom:'none'}} href="tel:0969236936">0969246936</a></p>
 <br></br>
<button type='submit' style={{display: "flex",
    justifyContent: "center",
    margin:"0 auto",
    alignItems: "center",
    textAlign: "center",
    borderRadius: "10px",
    padding: "5px 20px",
    border: "2px solid #f8e7d4",
    background: "linear-gradient(135deg, #e6f5b1, #b0d157)",
    color: "#504646",
    fontSize: "16px",
    fontWeight: 600,}}>Bảng giá</button>
        </form>
<ModalBank isOpen={ShowTable} onClose={()=>setShowTable(false)}> 
<Tableloan output={loaninput} CarInfo={CarInfo}/>
    </ModalBank>
    </div>
)}