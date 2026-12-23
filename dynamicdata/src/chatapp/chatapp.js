import React, { useMemo } from 'react'
import { IoCloseSharp } from "react-icons/io5"
import './chatapp.css'
import moment from 'moment';
import {
    playWelcome,
    Notimessengercome
} from '../sound/welcome.js';
import {socket} from '../socket.js'
import axios from 'axios'
import { IoIosSend } from "react-icons/io"
import { SiMessenger } from "react-icons/si"
import { useState } from 'react';
import { useEffect } from 'react'
import { useRef } from 'react';
import Sendmessagephone from '../sendmessage/Sendmessage.js';

let audio = new Audio('./sounds/welcome.wav') 
/* let song = audio('./welcomesound.') */
const domain=process.env.REACT_APP_Domain
const baseurl=process.env.REACT_APP_baseurl

const keyinfobip=process.env.REACT_APP_keymailinfowhatapp

const date =moment(Date.now()).format('YYYY-MM-DD HH:mm:ss')
function Chatapp() {
const [Show,setShow]=useState(false)
const [ListSendsocket,setListSendsocket]=useState([])
const [listmessenger,setlistmessenger]=useState([])
const [adminonline,setadminonline]=useState(false)
const [Value,setValue]=useState('')
const [Adminsocket,setAdminsocket]=useState([]) 
const [connect,setconnect]=useState(true)
const [JoinedRoom,setJoinedRoom]=useState(false)
const [idClient,setidClient]=useState(JSON.parse(localStorage.getItem("idClient"))||'')
const messengerend=useRef(null)
  const [socketId, setSocketId] = useState("");
const handleChange=(e)=>setValue(e.target.value)
const a=socket.id
useEffect(()=>{
  if(!idClient) return 
const fetchgetmessenger = async()=> {try {
const res= await fetch(`${domain}/messenger/getmessenger`,{method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({roomchat:idClient})})
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
  setlistmessenger(data)
} 
catch(err){console.log(err)}
}
fetchgetmessenger()
const updatechild={ method:"PUT",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({lasttimeonline:Date.now()})}
  
const update=async()=> {try {const res= await fetch(`${domain}/messenger/updateclient/${idClient}`,updatechild)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
}
catch(err){console.log(err)}
}
update()

socket.emit('online',JSON.stringify({id:idClient,online:true,socketid:a}))
 socket.emit('join room',idClient) 
/*  socket.emit('JoinBoxAdmin',idClient) */ 
},[idClient,socket])
 useEffect(()=>{
socket.on('receive',(value)=>{
    setShow(true)
  console.log(value)
  setAdminsocket([...Adminsocket,value])

})
messengerend.current?.scrollIntoView()

return
socket.off('receive')
},[Adminsocket]) 
  /* useEffect(()=>{
    if(!idClient)
socket.emit('socketavailable',({idClient,socketid:socket.id}))

  },[]) */

const handleSend=(e)=>{
e.preventDefault()
  if(!Value){alert('Vui lòng nhập tin nhắn')
    return
  }
  if(!idClient){alert('Vui lòng mở lại thanh chat')
    return
  }
 const time=!listmessenger[0]?0:listmessenger[listmessenger.length - 1].time
 if(Date.now()-time>dueTime){
/*   const myHeaders = new Headers();
myHeaders.append("Authorization", "App " + keyinfobip);
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");
const raw = JSON.stringify({
    "messages": [
        {
   "from": "447860088970",
            "to": "84969246936",
            "messageId": "cea062ac-8db8-44b2-b641-d18050411390",
            "content": {
                "templateName": "test_whatsapp_template_en",
                "templateData": {
                    "body": {
                        "placeholders": ["HongHai"]
                    }
                },
                "language": "en"
            }
        }
    ]
});

const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
};

const fetchwhatapps=async()=>{
  try{
const res=await fetch(`https://${baseurl}/whatsapp/1/message/template`,requestOptions )
if(!res.ok){ throw new Error("Không có dữ liệu trả về")}
  }
  catch(err){console.log(err)}

}
fetchwhatapps() */
Sendmessagephone(Value)
} 
setValue('')
 socket.emit('chat-app',JSON.stringify({messenger:Value,id:idClient,time:Date.now(),socketid:socket.id}), (err) => {
  if (err) {
       console.log(err)
}})
socket.emit('online',JSON.stringify({id:idClient,online:true}),(err) => {
  if (err) {
       console.log(err)     
}})
const sendmessenger=async()=>{
try {const res= await fetch(`${domain}/messenger/sendmessenger`,{method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({idcustomer:idClient,time:Date.now(),roomchat:idClient,messenger:Value})})
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
  const data=await res.json()
setlistmessenger(data)
}
catch(err){console.log(err)}
}
sendmessenger()
setAdminsocket([])
messengerend.current?.scrollIntoView()
}
const expiry = 10 //10 phút
var dueTime = expiry*60*1000;
console.log(dueTime)
const handleCombination=()=>{
playWelcome()
setShow(true)

if(!localStorage.getItem('idClient')){
/* const myHeaders = new Headers();
myHeaders.append("Authorization", "App " + keyinfobip);
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");
const raw = JSON.stringify({
    "messages": [
        {
   "from": "447860088970",
            "to": "84969246936",
            "messageId": "cea062ac-8db8-44b2-b641-d18050411390",
            "content": {
                "templateName": "test_whatsapp_template_en",
                "templateData": {
                    "body": {
                        "placeholders": ["HongHai"]
                    }
                },
                "language": "en"
            }
        }
    ]
});

const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
};

const fetchwhatapps=async()=>{
  try{
const res=await fetch(`https://${baseurl}/whatsapp/1/message/template`,requestOptions )
if(!res.ok){ throw new Error("Không có dữ liệu trả về")}
  }
  catch(err){console.log(err)}
}
fetchwhatapps() */
Sendmessagephone("có người")
const idClient=Number(`${Date.now()}${Math.floor(Math.random()*100)} `)
  localStorage.setItem("idClient",`${idClient}`)
  localStorage.setItem("datecreate",`${Date.now()}`)


setidClient(idClient)
const fetchcreateuser = async()=> {try {
const res= await fetch(`${domain}/messenger/createclient`,{method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({idcustomer:idClient,createTime:Date.now(),lasttimeonline:Date.now()})})
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
} 
catch(err){console.log(err)}
}
 fetchcreateuser()
} else {
const fetchgetmessenger = async()=> {try {
const res= await fetch(`${domain}/messenger/getmessenger`,{method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({roomchat:idClient})})
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
  setlistmessenger(data)
} 
catch(err){console.log(err)}
}
fetchgetmessenger()
}
/* else {
  localStorage.setItem('idClient',Date.now()+Math.floor(Math.random()*1000))
  localStorage.setItem('dateClient',new Date().toLocaleString())
}  */




/* 
//thong tin gửi tin nhắn mẫu whatsapp
 */

}
/* const time=!listmessenger[0]?0:listmessenger.pop().time 
console.log(listmessenger)
console.log(((Date.now()-time))>dueTime)
console.log(time) */
  return (
<div  className={`${Show ? 'chatappcontainer' : 'chatappcontainerclose'}`}>
{!Show&&<p onClick={handleCombination} className='openchat'>Chat với nhân viên <SiMessenger/></p>}
  {Show&&(<div><button onClick={()=>setShow(false)} className='closechat'><IoCloseSharp/></button>

  <span className={`${adminonline?"adminOnline":"adminOffline"}`}></span>

  <ul  style={{backgroundColor:"white",width:"300px",borderRadius:'5px',border:"1px solid",height:"200px",overflowY:"scroll"}}>
   <li className='messengerofadmin'>Bên em sẽ hỗ trợ ngay trong khoảng 2-3 phút nếu qua thời gian anh/chị có thể để lại số điện thoại để bên em hỗ trợ ngay khi xong việc ạ</li>
   {listmessenger[0]&&listmessenger.map((item)=><li className={`${item.idcustomer==1?"messengerofadmin":"messengerofsender"}`} key={item.idmessenger}><div >{item.messenger}<small >{moment(item.time).format('HH:mm')}</small></div></li>)}
        
    
{Adminsocket[0]&&Adminsocket.map((item,index)=><li className="messengerofadmin"  key={index}>{item.messenger}<small >{moment(item.time).format('HH:mm')}</small></li>)} 
  <li style={{background:'white'}} ref={messengerend}></li>
    </ul>

    <form className='formchatapp'  style={{display:"flex",flexDirection:"row",alignItems:"center"}}>
    <div className='containerchat'>
    <button type='button'   onClick={handleSend}><IoIosSend size={30}/></button>
    <textarea onChange={handleChange} value={Value}
    onKeyDown={e => {
                if (e.key === "Enter") handleSend(e);
              }} ></textarea>
    
    </div>
    </form></div>)}
</div>
)
}
export default Chatapp

/* const checkID=(e)=>{
 e.preventDefault() 
   console.log(Date.now())
  console.log(Math.floor(Math.random()*1000)) 
 const fetchinfochat = async()=> {try {
const res= await fetch('',{
  
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify('co khach'),
    })
console.log(res)
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()

} 
catch(err){console.log(err)}
 
 }
 
fetchinfochat()
} */