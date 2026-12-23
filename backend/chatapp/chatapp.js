const { Server } = require('socket.io')
const url_frontend =process.env.URL_FRONTEND
const rooms = []

function chatapp(server){
const io=new Server(server,{
  cors: {
    origin: `${url_frontend}`
}})
io.on('connection',(socket) => {

 //handle new mesenger
 socket.on('chat-app',(value)=>{

    socket.broadcast.emit('chat-app',value)

  })
console.log(socket.rooms)
socket.on('online',(value)=>{
console.log(value)
    io.emit('online',value)
})

socket.on('join room',room=>{
  console.log(room)
  socket.join(room)

/* socket.to(room).emit('Admindsend',(value)=>{
console.log(value)
}
//the nay don gian qua
) */
}) 
socket.on('Adminsend',data=>{
  console.log(data,6)
   socket.to(data.idroom).emit('receive',data) 
})
   
})}


module.exports =chatapp



  // Join a room
 