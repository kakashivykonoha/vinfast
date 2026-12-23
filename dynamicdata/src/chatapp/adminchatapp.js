
import { useState,useEffect } from "react";
import "./AdminChat.css";
import moment from 'moment';
import openSocket from 'socket.io-client'
import {socket} from '../socket.js'
import { useRef } from "react";
import { Notimessengercome } from "../sound/welcome.js";

const domain=process.env.REACT_APP_Domain
export default function AdminChat() {
  const [selected, setSelected] = useState(1);
  const [messageAdmin, setMessageAdmin] = useState("");
  const [search, setSearch] = useState("");
  const [Adminjoinedroom,setAdminjoinroom]=useState(false)
  const [SocketIDclient,setSocketIDclient]=useState('')
  const [Conversation,setConversation]=useState([])
  const [onlineStatus, setOnlineStatus] = useState([]);

  const [MessageClient,setMessageClient]=useState([{messenger:''}])
  const [MessageComing,setMessageComing]=useState([])
  const [SocketioId,setSocketioId]=useState('')
  const [MessageSocketselect,setMessageSocketselect]=useState([])
  const [ListClient,setListClient] = useState(['']);
  const [loading,setloading]=useState(true)
  const messengerend=useRef(null)
  console.log(selected)
useEffect(()=>{
 const authen = { method: 'GET',
    headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}

const fetchListClient = async()=> {try {
const res= await fetch(`${domain}/messenger/list`,authen);

if(res.status==500 ) throw new Error ("Vui lòng đăng nhập")    
const data=await res.json()

setListClient(data[0])
setMessageClient(data[1])
setloading(false)
} 
catch(err){console.log(err)
setloading(false)
}}

fetchListClient()

},[])
const handleSelect=(id)=>{
  setSelected(id)
  setConversation(MessageClient.filter(item=>item.roomchat===id))
  setMessageSocketselect(MessageComing.filter(item=>item.id===id))
const roomavaible=new Set(onlineStatus.map(item=>item.id))
  socket.emit('join room',id)

}
useEffect(()=>{
    setMessageSocketselect(MessageComing.filter(item=>item.id==selected))
messengerend.current?.scrollIntoView()
  },[MessageComing])
useEffect(()=>{
socket.on('chat-app',value=>{
  setMessageComing([...MessageComing,JSON.parse(value)])
   Notimessengercome()
  console.log(value)
})

socket.on('online',value=>{

  setOnlineStatus(prev => [...prev,JSON.parse(value)])
})

/* socket.on('joined-room',()=>setAdminjoinroom(true)) */
return ()=>{
  socket.off('chat-app')
socket.off('online')
/* socket.off('joined-room') */
}
},[MessageComing])
console.log(Adminjoinedroom)
const currentChat =ListClient.find(item => item.idcustomer === selected);
 const handleSend = (e,id) => {
e.preventDefault();
if(!messageAdmin) return
console.log(id)
const sendmessenger=async()=>{
try {const res= await fetch(`${domain}/messenger/sendmessengeradmin`,{method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({idcustomer:1,time:Date.now(),roomchat:id,messenger:messageAdmin})})
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
  const data=await res.json()
setConversation(data[0])
setMessageClient(data[1])


messengerend.current?.scrollIntoView()
}
catch(err){console.log(err)}
}
socket.emit('Adminsend',({time:Date.now(),messenger:messageAdmin,idroom:id}))
setMessageComing([])
sendmessenger()
setMessageAdmin('')
}

console.log(onlineStatus)
console.log(new Set(onlineStatus))
return (
    <div className="adminChat">

      {/* SIDEBAR */}
      <aside className="chatSidebar">

<h2>Messages</h2>

     <div className="chatList">
          {!loading&&ListClient.map(chat => (
              <div key={chat.idcustomer}
                className={`chatUser ${selected === chat.id ? "active" : ""}`}
                onClick={()=>handleSelect(chat.idcustomer)}>
<div> {chat.idcustomer}{ onlineStatus.find(item => item.id === chat.idcustomer)?.online&& <span className="onlineDot" /> }
                </div>
<time style={{fontWeight:'600'}} >Ngày tạo: {moment(chat.createtime).format('DD-MM-YY HH:mm:ss')}</time>
<small style={{fontSize:"smaller",fontWeight:'600'}}>Lastime online: {moment(chat.lasttimeonline).format('DD-MM-YY HH:mm:ss')}</small>
                  <small style={{fontWeight:'500'}}>
Tin nhắn cuối:{MessageClient.filter(item=>item.idcustomer==chat.idcustomer).pop()?.messenger}
<sub style={{margin:'5px',color:'black',fontWeight:'550'}}> {moment(MessageClient.filter(item=>item.idcustomer==chat.idcustomer).pop()?.time)?.format("HH:mm")}
               </sub>   </small>
                
              </div>
            ))}
        </div>
      </aside>

      {/* CHAT CONTENT */}
     {currentChat ? (
        <main className="chatMain">

          <header className="chatHeader">
            <div className="chatAvatar">
              {currentChat.idcustomer}
              {currentChat.online && <span className="onlineDot" />}
               <p>{onlineStatus.find(item => item.id === currentChat.idcustomer)?.online ? "Đang hoạt động" : "Ngoại tuyến"}</p>  
            </div>
          </header>
          <div className="chatMessages">
              {Conversation.map((msg,index) => (
              <div key={index} className='messageRow'>
                <div className={`${msg.idcustomer==1?"messageBubbleAdmin":"messageBubble"}`}>
                  {msg.messenger}
                  <small>{moment(msg.time).format('HH:mm')}</small></div>
                  </div>
            ))}
  {MessageComing[0]&&MessageSocketselect.map((msgsocket,index)=><div className="messageBubble">{msgsocket.messenger}<small>{moment(msgsocket.time).format('HH:mm')}</small></div>)}
                <div style={{background:'white'}} ref={messengerend}></div>
                </div>
          <div className="chatInputArea">
        
            <button onClick={(e)=>handleSend(e,currentChat.idcustomer)}>
              Gửi
            </button>
            <input
              placeholder="Nhập tin nhắn..."
              value={messageAdmin}
              onChange={e => setMessageAdmin(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") handleSend(e,currentChat.idcustomer);
              }}
            />

          </div>

        </main>
      ) : (
        <main className="chatEmpty">
          Chọn một cuộc hội thoại để bắt đầu
        </main>
      )} 

    </div>
  );
}
