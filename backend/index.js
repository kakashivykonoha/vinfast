const express=require('express');
const mysql=require('mysql2')
const bodyParser=require('body-parser')
var cors=require('cors');
const { createServer } = require('node:http')//làm server bọc cái express
//cái này dành cho socket
require('dotenv').config()
var chatapp=require(__dirname+"/chatapp/chatapp.js")
const url_frontend =process.env.URL_FRONTEND
const app=express()
const honghai = createServer(app)
  const upload=require(__dirname+"/upload/upload.js")
const  mailform=require(__dirname+"/mailform/forminfo.js")
const product=require(__dirname+"/product/product.js") 
const login=require(__dirname+"/loginauthentication/login.js")
const frondend=require(__dirname+"/showClient/frondend.js")
const storagechatapp=require(__dirname+"/chatapp/storagechatapp.js")
const port =process.env.PORT
app.use(bodyParser.urlencoded(true))
app.use(bodyParser.json())
app.use(upload)
app.use(storagechatapp)
app.use(frondend)
app.use(login.router)
app.use(product)
app.use(mailform)
app.use(cors({origin:`${url_frontend}`}))

//chỉ sử dụng cors ở đây thôi

//không đọc được khả năng nhiều do cái body parse này
// Middleware to parse URL-encoded bodies (from HTML forms)

 

/* 
Simple Usage
var express=require('express')
var cors=require('cors')
var app=express()
//adds headers Access control allow origin
varr corsOptions-

*/
/* app.use('/api/addproduct:id',RouterPath) */
// đây là upload file


//tới tận đây luôn

/* app.post('/api/product',(req,res)=>{
    const productCars=req.body;
    const specs=Object.keys(productCars);
    
    const keyPconst letters = new Set(["a","b","c"]);roducts=specs.map(spec=>spec+' '+'varchar(200)');
    const ColumnProducts=specs.map(spec=>'ADD COLUMN IF NOT EXISTS'+' '+spec+' '+'varchar(200)')

let table=`CREATE TABLE IF NOT EXISTS carsinfo (id int(11) AUTO_INCREMENT primary key,${keyProducts.toString()})`;
connection.query(table,function(err){
if(err){console.log(err)} else {
  if(err){console.log(err)}else{
    let insertvalue=`INSERT INTO carsinfo SET ?`;
connection.query(insertvalue,productCars,function(err,result){
  if(err){console.log(err)} else {
    console.log(' data insert');
  }})}}})}) */


chatapp(honghai)
honghai.listen(port,function(){
  console.log(`web server listening on port ${port}`)
})

