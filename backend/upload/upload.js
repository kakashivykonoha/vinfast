const express=require('express')
const connection=require(`../connection/database`)
const cloudinary=require(`../cloudinary/cloudinary`)
const router=express.Router()
const path=require('path')
const fs=require('fs')
const UploadDisk=require(`../config/multer.config`)
var cors = require('cors');
require('dotenv').config()
var multer=require('multer')
const url_frontend =process.env.URL_FRONTEND
router.use(cors({origin:`${url_frontend}`}))


/* var nameImages=fs.readdirSync('./upload/images/', {withFileTypes: true})
.filter(item => !item.isDirectory())
.map(item => item.name) */
//trả về list file

router.use(express.json());
 
router.use(express.urlencoded({extended:true}))

//kiểm tra có 1 cái memoryStore không biết có phải lưu trên đám mấy ko



 
router.post(`/api/uploadslider`,UploadDisk.Diskstorage.single('singlephoto'),async (req,res)=>{
  try {
  var image=await req.file;
  var date= req.body.Date
  const UptoCloudinary=await cloudinary.uploader.upload(`./upload/single/${image.filename}`,{
  asset_folder:`vinfast/sliderhome`,public_id:Date.now()})
  fs.unlinkSync(`./upload/single/${image.filename}`) 
   const public_id = UptoCloudinary.public_id;
const urldashboard = await cloudinary.url(UptoCloudinary.public_id, {
    width: 150,
    height: 100,
    quality: 'auto',
    
    })
    console.log(UptoCloudinary)
    const Link = await cloudinary.url(UptoCloudinary.public_id, {
quality: 'auto',
    width: 1920,
    aspect_ratio: "3:2",
    crop:'auto',
    fetch_format: "auto",
  
})
console.log(Link)
  const sql=`INSERT INTO homeslider (Link, Date,Link_resize,public_id) VALUES (?,?,?,?)`
  var uptomysql = await connection.promise().query(sql,[Link,date,urldashboard,public_id]) 
  const sql2=`SELECT id_slider,Link,public_id,Link_resize FROM homeslider`
  const result=await connection.promise().query(sql2)
  res.status(201).json(result[0])
}
  catch(error){
    console.log(error)
    res.status(400).json({message:error.message})}}) 

 router.post('/api/uploadavatar/:id',UploadDisk.Diskstorage.single('singlephoto'),async (req,res)=>{
  try {var a= await req.file
   var id= req.params.id
  const UptoCloudinary= await cloudinary.uploader.upload(
    `./upload/single/${a.filename}`,{
  asset_folder:`vinfast/avartars/${id}`,public_id:Date.now()})
fs.unlinkSync(`./upload/single/${a.filename}`) 
        
const Link = await cloudinary.url(UptoCloudinary.public_id, {
quality: 'auto',
    width: 800,
    height: 600,
})    

  const public_id = UptoCloudinary.public_id;
  
  var a = {avatar:Link,public_id:public_id} 

  let sql=`UPDATE carsintro SET ? WHERE id=${id}`;
 var uptomysql = await connection.promise().query(sql,a)
  
  const sql2=`select avatar from carsintro where id=${id}`
 var gettomysql=await connection.promise().query(sql2)
    res.status(201).json(gettomysql[0])
    
    
}
catch(error){
    console.log(error)
    res.status(400).json({message:error.message})}}) 

 router.post('/api/uploadlistproduct/:id',UploadDisk.Diskstorage.array('arraylist'),async (req,res)=>{
try { var a= await req.files
console.log(a) 
 var id=await req.params.id

  for await (let item of a){
  try{
const uploader= await cloudinary.uploader.upload(
  `./upload/images/${item.filename}`,{
  asset_folder:`vinfast/products/${id}`,public_id:Date.now()})

  fs.unlinkSync(`./upload/images/${item.filename}`) 
  const url =await cloudinary.url(uploader.public_id, {
    height: 1000,
    quality: 'auto',
    fetch_format: "auto",
     secure: true})
     console.log(url)
      let insertvalue=`INSERT INTO arraylistphoto SET ?`;
      let object= await {id_product:id,Link:url,public_id:uploader.public_id}
 await connection.promise().query(insertvalue,object)  
}
catch(err1){console.log(err1)}}

const result2= await connection.promise().query(`select*from arraylistphoto where id_product=${id} and color_classification=0`) 
res.status(201).json(result2[0])
}


catch(err){console.log(err)}
 })
router.post('/api/avatarnews/:id',UploadDisk.Diskstorage.single('singlephoto'),async(req,res)=>{
  try {
    const file=await req.file
    const id=req.params.id
    const title=req.body.title
  const UptoCloudinary=await cloudinary.uploader.upload(`./upload/single/${file.filename}`,{
  asset_folder:`vinfast/avatarnews`,public_id:Date.now()
})
fs.unlinkSync(`./upload/single/${file .filename}`) 
const url =cloudinary.url(UptoCloudinary.public_id, {
    height: 800,
    quality: 'auto',
     fetch_format: "auto",
     secure: true,
    })
const a= await {avatar_news:url,public_id:UptoCloudinary.public_id}
const mysql=`UPDATE post SET  ? WHERE id_post=${id}`
const query= await connection.promise().query(mysql,a)
const result=await connection.promise().query(`select*from post`)
res.status(201).json(result[0])
}
  catch(err){console.log(err)}
})
router.post(`/api/uploadimagebycolor/:id`,UploadDisk.Diskstorage.single('singlephoto'),async (req,res)=>{
try {
  const file= await req.file
console.log(file)

const id=req.params.id
console.log(id)
const version=req.body.Version
const color=req.body.name_color
const money=req.body.money
const available=req.body.available
console.log(req.body.available)



const UptoCloudinary=await cloudinary.uploader.upload(`./upload/single/${file.filename}`,{
  asset_folder:`vinfast/products/${id}`,public_id:Date.now()
})

fs.unlinkSync(`./upload/single/${file .filename}`) 
const url =cloudinary.url(UptoCloudinary.public_id, {
    height: 1000,
    quality: 'auto',
     fetch_format: "auto",
     secure: true,
    })
    
      console.log(UptoCloudinary)
    console.log(url)
    console.log(UptoCloudinary.public_id)
    const sql=`INSERT INTO arraylistphoto  (id_product,Version,Link,available,name_color,public_id,addmoney,color_classification) VALUES ?`
var uptomysql = await connection.promise().query(sql,[[[id,version,url,available,color,UptoCloudinary.public_id,money,1]]]) 
var result =await connection.promise().query(`select*from arraylistphoto WHERE id_product=${id} and color_classification=1`)
res.status(201).json(result[0])
}
catch(err){console.log(err)}
})
router.post('/api/posts',UploadDisk.Diskstorage.single('singlephoto'),async(req,res)=>{
const file=req.file
console.log(file)
console.log(req.body)
const a= {id_category:req.body.id_category,title:req.body.title,
date:req.body.date,public:req.body.public,desc:req.body.desc} 
console.log(file) 
try{
if(req.file){
 const uploadper= await cloudinary.uploader.upload(`./upload/single/${file.filename}`,
{asset_folder:`vinfast/avatarnews`,public_id:Date.now()})
fs.unlinkSync(`./upload/single/${file.filename}`)
const url =await cloudinary.url(uploadper.public_id, {
    height: 600,
    quality: 'auto',
    fetch_format: "auto",
     secure: true,
  })
  a.avatar_news= await url
a.public_id=  await uploadper.public_id

const mysql=`INSERT INTO post SET ?`
const query= await connection.promise().query(mysql,a)
const result=await connection.promise().query(`select*from post ORDER BY  id_post DESC`)
res.status(201).json(result[0])
}
else{
const mysql=`INSERT INTO post SET ?`
const query= await connection.promise().query(mysql,a)
const result=await connection.promise().query(`select*from post ORDER BY  id_post DESC`)
res.status(201).json(result[0])

}
}
catch(err){console.log(err)}
})
/* 
try{
file
const mysql=`INSERT INTO post SET ?`
const query= await connection.promise().query(mysql,a)

const mysql2=`select*from post ORDER BY id_post DESC LIMIT 1`  
const getid=await connection.promise().query(mysql2)
console.log(getid[0])
res.status(201).json(getid[0])
}
catch(err){
  console.log(err)
  res.status(400).json({message:err.message})
}}) */

router.post('/api/imgposts',UploadDisk.Diskstorage.array('arraylist'),async(req,res)=>{
 
try {

var a= await req.body


var b= await req.files
const combine= (Array.isArray(a.description) ? b.map((item,index)=>({file:item,description:a.description[index],id:a.id[index]})) : b.map((item,index)=>({file:item,description:a.description,id:a.id})))
console.log(combine)
await combine.forEach(async(item,index)=>{
  try {
const uploadper= await cloudinary.uploader.upload(`./upload/images/${item.file.filename}`,
{asset_folder:`vinfast/news/${item.id}`,public_id:Date.now()})
fs.unlinkSync(`./upload/images/${item.file.filename}`)
const url =await cloudinary.url(uploadper.public_id, {
    height: 700,
    quality: 'auto',
    fetch_format: "auto",
     secure: true,
  })
const sql=`INSERT INTO imgposts  (public_id,img_upload,id_post,desc_img) VALUES ?`
const uptomysql = await connection.promise().query(sql,[[[uploadper.public_id,url,item.id,item.description]]])
}
catch(err){console.log(err)}
})
const result=await connection.promise().query(`select*from post`)
const result2=await connection.promise().query(`select*from imgposts`) 
res.status(201).json([result[0],result2[0]])

}
catch(err){console.log(err)}})


//upload từng mẫu xe
router.post(`/api/reels/video`,UploadDisk.Diskstorage.single('singlephoto'),
async (req,res)=>{
  try {
const file= await req.file
console.log(file)
const Body= await req.body
const date=Body.date
const type=Body.type
const Note=Body.Note
console.log(Body)
const UptoCloudinary=await cloudinary.uploader.upload(`./upload/single/${file.filename}`,{
 resource_type:"video", 
  asset_folder:`vinfast/storys/${date}-$${file.filename}`,public_id:Date.now()
})
fs.unlinkSync(`./upload/single/${file.filename}`)
const newurl =await cloudinary.url(UptoCloudinary.public_id, {
  resource_type: 'video',
  height:800,
  fetch_format: "auto",
  quality: 'auto',
  secure: true    
  })
    console.log(newurl)
    const public_id=UptoCloudinary.public_id
const sql=`INSERT INTO reels  (type,public_id,date,Link,Note) VALUES ?`
const uptomysql = await connection.promise().query(sql,[[[type,public_id,date,newurl,Note]]])
const result=await connection.promise().query(`select*from reel`)
res.json(result[0])

}
  catch(err){console.log(err)
}}
)
router.post(`/api/reels/img`,UploadDisk.Diskstorage.single('singlephoto'),
async (req,res)=>{
  try {
const file= await req.file
console.log(file)

const Body= await req.body
const date=Body.date
const type=Body.type
const Note=Body.Note

const UptoCloudinary=await cloudinary.uploader.upload(`./upload/single/${file.filename}`,{
   asset_folder:`vinfast/storys/${date}-${file.filename}`,public_id:Date.now()
})


fs.unlinkSync(`./upload/single/${file.filename}`)
const newurl =await cloudinary.url(UptoCloudinary.public_id, {
  height:600,
  quality: 'auto',
  secure: true,
  fetch_format: "auto"    
})
        console.log(UptoCloudinary)
const public_id=UptoCloudinary.public_id

const sql=`INSERT INTO reels  (type,public_id,date,Link,Note) VALUES ?`
const uptomysql = await connection.promise().query(sql,[[[type,public_id,date,newurl,Note]]])
const result=await connection.promise().query(`select*from reels`)
res.json(result[0])
}
  catch(err){console.log(err)
}}
)
router.put(`/api/reels`,async(req,res)=>{
try {const a= await req.body
  
const x= await req.body.check?1:0
const mysql=`UPDATE reels SET public=${x} where idReel=${a.id}`
await connection.promise().query(mysql)
const result=await connection.promise().query('select*from reels')
await res.status(201).json(result[0])

}
catch(err){console.log(err)}
})
router.put(`/api/posts/public`,async(req,res)=>{
try {const a= await req.body
  
const x= await req.body.check?1:0
const mysql=`UPDATE post SET public=${x} where id_post=${a.id}`
await connection.promise().query(mysql)
const result=await connection.promise().query('select*from post')
await res.status(201).json(result[0])

}
catch(err){console.log(err)}
})
module.exports=router
/* <video height='800' poster='https://res.cloudinary.com/dfpgpcaso/video/upload/c_scale,h_800,q_auto/1792946534308.jpg?_a=BAMCr6Us0'><source src='https://res.cloudinary.com/
dfpgpcaso/video/upload/c_scale,h_800,q_auto/1792946534308.webm?_a=BAMCr6Us0' 
type='video/webm'><source 
src='https://res.cloudinary.com/dfpgpcaso/video/upload/c_scale,h_800,q_auto/1792946534308.mp4?_a=BAMCr6Us0' 
type='video/mp4'><source src='https://res.cloudinary.com/dfpgpcaso/video/upload/c_scale,h_800,q_auto/1792946534308.ogv?_a=BAMCr6Us0' 
type='video/ogg'></video> */
/*  a.forEach((item)=>{
cloudinary.uploader.upload(
  `./upload/images/${item.filename}`,{
  asset_folder:'vinfast/news/',public_id:item.filename},(err,result)=>{

    if(err){console.log('lỗi upload')}
    else {console.log(`up thanh cong ,${result.url}`);
 fs.unlinkSync(`./upload/images/${item.filename}`) 
      let insertvalue=`INSERT INTO arraylistphoto SET ?`;
      let object={id_product:id,description:'',Link:result.url}
connection.query(insertvalue,object,function(err,result){
  if(err){console.log(err)} else {
    console.log(`upload success photo insert ${item.filename}`);}
  connection.query(`select*from arraylistphoto WHERE id_product=${id}`,(err,result2)=>{
    if(err){console.log(err)}
    else{
res.status(201).json(result2)      
    }
  }
  )})
}})
}) */
/* 
router.post('/api/uploadslider',UploadDisk.parser.single('singlephoto'), async (req,res)=>{
try {var image=await req.file
var date= req.body.Date
const UptoCloudinary=await cloudinary.uploader.upload(`${image.url}`,{
  asset_folder:'vinfast/sliderhome',public_id:image.public_id
})
const url=UptoCloudinary.secure_url
cloudinary.uploader.destroy(`${image.url}`)
const sql=`INSERT INTO homeslider (Link, Date) VALUES ?`
var uptomysql = await connection.promise().query(sql,[[[url,date]]])
const sql2=`SELECT id_slider,Link FROM homeslider`
const result=await connection.promise().query(sql2)
res.status(201).json(result)
}
catch(err){res.status(400).json({message:error.message})}}) */