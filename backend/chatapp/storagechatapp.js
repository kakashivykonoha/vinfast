const express=require('express')
const mysql=require('mysql2')
const router=express.Router()
var cors = require('cors');
const authen=require('../loginauthentication/login')
const connection=require('../connection/database')
const url_frontend =process.env.URL_FRONTEND
router.use(cors({origin:`${url_frontend}`}))
router.post('/messenger/createclient',async (req,res)=>{
try{
    const info=req.body
    let mysql=`INSERT INTO customeronline SET ?`
await connection.promise().query(mysql,info)
}
catch(err){console.log(err)}
})
router.get('/messenger/list',authen.authenToken,async (req,res)=>{
try{
    let mysql=`SELECT*FROM customeronline order by lasttimeonline desc `
    const result=await connection.promise().query(mysql)
const b1=await result[0].map(item=>item.idcustomer).join(',')
const result1= await connection.promise().query(`select*from messenger where roomchat in (${b1})`)
res.status(200).json([result[0],result1[0]])
}
catch(err){console.log(err)}
})
router.post('/messenger/sendmessenger',async (req,res)=>{
try{
    const info=await req.body
    let mysql=`INSERT INTO messenger SET ?`
await connection.promise().query(mysql,info)
let mysql2=`select*from messenger where roomchat=${info.roomchat} `
const result=await connection.promise().query(mysql2,info)
res.status(201).json(result[0])
}
catch(err){console.log(err)}
})
router.post('/messenger/sendmessengeradmin',async (req,res)=>{
try{
    const info=await req.body
    let mysql=`INSERT INTO messenger SET ?`
await connection.promise().query(mysql,info)
let mysql2=`select*from messenger where roomchat=${info.roomchat} `
const result=await connection.promise().query(mysql2,info)
let mysql3=`select*from messenger`
const result2=await connection.promise().query(mysql3,info)
res.status(201).json([result[0],result2[0]])

}
catch(err){console.log(err)}
})
router.post('/messenger/getmessenger',async (req,res)=>{
try{
    const room=req.body.roomchat
    let mysql=`select*from messenger where roomchat=${room} order by time asc`
const result=await connection.promise().query(mysql)
res.status(200).json(result[0])

}
catch(err){console.log(err)}
})

router.put('/messenger/updateclient/:id',async (req,res)=>{
try{
    const id=req.params.id
    const info=req.body
    let mysql=`UPDATE customeronline SET ? WHERE idcustomer = ?`
const result=await connection.promise().query(mysql,[info,id])
}
catch(err){console.log(err)}
})

module.exports=router