const express=require('express')
const mysql=require('mysql2')
const router=express.Router()
const connection=require('../connection/database')
const bodyParser=require('body-parser')
router.use(bodyParser.urlencoded(true))
router.use(bodyParser.json())
var cors = require('cors');
const url_frontend =process.env.URL_FRONTEND
router.use(cors({origin:`${url_frontend}`}))
router.get('/frontend/products',(req,res)=>{

  connection.query(`select distinct internal_name from carsintro ORDER BY internal_name`,
    function(err,result){
      if(err){console.log(err)}
    else{
      
      res.json(result)
    }
})
})
router.get('/frontend/menu/products/:id',(req,res)=>{
const id_product=req.params.id;

const sql=`select namecar,version,Last_update,seats,price from carsintro where id=${id_product} and public=1`
  connection.query(sql,(err,result)=>{
    if(err){console.log(err)}
    else{
res.json(result[0])
  }})
})
router.get('/frontend/menu/products',(req,res)=>{

  const sql=`select* from carsintro ORDER BY view DESC`
  connection.query(sql,
    function(err,result){
      if(err){console.log(err)}
    else{

     
      res.json(result)
    }
})
})
router.get('/frontend/promotions/:id',(req,res)=>{
const id_product=req.params.id;
  const sql=`select * from promotion_programs where product_id=${id_product} AND active=1 ORDER BY category DESC`
  connection.query(sql,
    function(err,result){
      if(err){console.log(err)}
    else{
      if(result.length==0){res.status(404).json({message:"Chưa cập nhật khuyến mãi"})}
      else{console.log(`get promotion info success`)
     
      res.json(result)
      }}
})
})
/* router.get('/frontend/table/:namecar',(req,res)=>{
const namecar=req.params.namecar
  const sql=`select distinct namecar,price,id,version from carsintro Where namecar=? and public=1`
  
  connection.query(sql,[namecar],
    function(err,result){
      if(err){throw (err)}
    else{
     
      if(result.length==0){res.status(404).json({message:"Không có dữ liệu"})}
     else { console.log(`get info carintro for ${namecar} success`)

     res.json(result)
    }
}})})

router.get('/frontend/uniquespecs/:namecar',(req,res)=>{
const namecar=req.params.namecar
const sql1=`SELECT id FROM carsintro WHERE namecar=?`

connection.query(sql1,[namecar],
    function(err,result){
      if(err){console.log(err)}
    else {
    if(result.length==0){res.status(404).json({message:"Không có dữ liệu"})}
    else {
      var idproduct=result.map(item=>item.id);
      var text=idproduct.join()
const sql2=`select distinct description_eng,description_vn,id_parent from children_spec Where id_product IN (${text})AND children_spec_depth=1 `
      connection.query(sql2,(err,result2)=>{
      if(err) throw (console.log(err))
       else {
      if(result2.length==0){res.status(404).json({message:"Không có dữ liệu"})}
      else {
        res.json(result2)
      console.log(`get unique spec name for ${namecar} success`)
 
      }
    }
})}}})})

router.get('/frontend/titlespec/:namecar',(req,res)=>{
  const namecars=req.params.namecar;

const sql=`SELECT id FROM carsintro WHERE namecar=?`
connection.query(sql,[namecars],
    function(err,result){
      if(err){throw new Error("error when get id product of  specification",
        console.log(err)
      )}
    else{
      if(result.length==0){res.status(404).json({message:"Không có dữ liệu"})}
else {
      var idproduct=result.map(item=>item.id);
var text=idproduct.join()


let sql2=`select description_eng,id_product,children_spec_depth,
    description_vn,children_specinfo,id_children_spec,
    description_vn,id_parent from children_spec where id_product IN(${text})`
    connection.query(sql2,(err,result2)=>{
      if(err) throw (console.log(err))
       else {
      if(result2.length==0){res.status(404).json({message:"Không có dữ liệu"})}
      else {
        console.log(`get info specification for ${namecars} success`)   
        res.json(result2)
   
      }}}) }}})}) */

router.get('/frontend/table/:namecar',async (req,res)=>{
const namecars=req.params.namecar;
try{
const sql=`SELECT namecar,price,id,version FROM carsintro WHERE internal_name=? and public=1`
 const result= await connection.promise().query(sql,[namecars])
if(result.length==0){res.status(404).json({message:"Không có dữ liệu"})}
      var idproduct=await result[0].map(item=>item.id);
var text=idproduct.join()
console.log(text)
const headerspecification=await connection.promise().query(`select *from cartitlespec`)

const childrenname2=`select distinct description_eng,description_vn,id_parent from children_spec 
Where id_product IN (${text})AND children_spec_depth=1 `

const childreninfo=`select description_eng,id_product,children_spec_depth,
    description_vn,children_specinfo,id_children_spec,
    description_vn,id_parent from children_spec where id_product IN(${text})`
 const result2= await connection.promise().query(childrenname2)
 const result3= await connection.promise().query(childreninfo)
    res.status(200).json([result[0],headerspecification[0],result2[0],result3[0]])
  }

    catch(err){console.log(err)}
})

//lấy ảnh
router.get('/frontend/img/carousel/:id',(req,res)=>{
const idproduct=req.params.id

  connection.query(`select*from arraylistphoto WHere id_product=${idproduct}`,
    function(err,result){
      if(err){/* console.log(err) */
        {res.status(404).json({message:"Không có dữ liệu"})}}
    else{
      if(result.length==0){res.status(404).json({message:"Chưa Up ảnh"})}
      else {
      console.log(`get info Image ${idproduct}`)
      res.json(result)
    }
}})
})
router.get('/frontend/img/carousel/:id',(req,res)=>{
const idproduct=req.params.id

  connection.query(`select*from arraylistphoto WHere id_product=${idproduct}`,
    function(err,result){
      if(err){console.log(err)
        {res.status(404).json({message:"Không có dữ liệu"})}}
    else{
      if(result.length==0){res.status(404).json({message:"Chưa Up ảnh"})}
      else {
      /* console.log(`get info Image ${idproduct}`) */
      res.json(result)
    }
}})
})
router.post('/viewproduct',(req,res)=>{

  const viewed=req.body.views

  const id=req.body.id
  const mysql=`UPDATE carsintro SET view=view +${viewed} WHERE id=${id} `
  connection.query(mysql,(err)=>{
if(err){console.log(err)}
}
)
})
router.get('/frontend/homeslider',(req,res)=>{
let sql=`SELECT Link,title,Link_Navigate,X,Y FROM homeslider`
connection.query(sql,(err,result)=>{

if(err){res.status(400).json({message:err.message})}
else{

  res.status(200).json(result)
}
})})  

router.get('/frontend/posts/:idproduct',async (req,res)=>{
const idproduct=req.params.idproduct
const sql=`select*from post where id_category=${idproduct} and public=1`
try { 
 const result=await connection.promise().query(sql)
const b1=await result[0].map(item=>Number(item.id_post)).join(',')

if(result[0].length==0) throw new Error ('Không có giá trị trả về')

const result1= await connection.promise().query(`select*from imgposts where id_post in (${b1}) `)
res.status(201).json([result[0],result1[0]])


}
 catch(err){res.status(400).json(err)
  console.log(err)
 }
})
 
router.get('/frontend/news',(req,res)=>{
  const idproduct=req.params.idproduct

 const sql=`select post.id_post, imgposts.img_upload,imgposts.desc_img,post.title,post.desc from imgposts INNER JOIN post  ON imgposts.id_post=post.id_post where id_category=${idproduct}` 
connection.query(sql,(err,result)=>{
  if(err){console.log(err)}
  else {
   
    res.json(result)
    console.log(result)
  }
})
})

router.get('/frontend/reels',function(req,res){

 
  connection.query(`select*from reels where public=1`,
    function(err,result){
      if(err){ console.log(err)}
  else {
  
      res.json(result)
    
     
    }}) 
})
router.post('/frontend/newsbyname',async(req,res)=>{
 try{ const a=await req.body
  console.log(a)

const b=await a.map(item=>Number(item.id))



 const result= await connection.promise().query(`select*from post where id_category in (?) and public=1`,[b])
 
const b1=await result[0].map(item=>Number(item.id_post))

if(result[0].length==0) throw new Error ('Không có giá trị trả về')

const result1= await connection.promise().query(`select*from imgposts where id_post in (?)`,[b1])
res.status(201).json([result[0],result1[0]])
console.log([result[0],result1[0]])
}
 catch(err){res.status(400).json(err)}
})
router.get('/frontend/dailynews', async (req, res) => {
    try {
const result = await connection.promise().query(`SELECT * FROM post 
WHERE id_category = 2000 
ORDER BY id_post DESC`);
const a= await result[0].map(item=>item.id_post).toString()
const result1=await connection.promise().query(`SELECT * FROM imgposts where id_post IN (${a})`);

res.status(200).json([result[0],result1[0]])
} catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Lỗi lấy dữ liệu tin tức' });
    }
});
router.post('/viewstory',(req,res)=>{

  const viewed=req.body.views

  const id=req.body.id
  const mysql=`UPDATE reels SET viewed=viewed +${viewed} WHERE idReel=${id}`
  connection.query(mysql,(err)=>{
if(err){console.log(err)}
}
)
})
router.post('/likestory',(req,res)=>{

  const liked=req.body.like

  const id=req.body.id
  const mysql=`UPDATE reels SET reaction=reaction +${liked} WHERE idReel=${id}`
  connection.query(mysql,(err)=>{
if(err){console.log(err)}

}
)
})

 router.post("/customer/form1", async (req, res) => {
  try {
    const body = await req.body;
    console.log(body)
     const info=await {name:body.name,phonenumber:body.phone,product:body.version,date:body.date}  
    console.log(info)
     const sql = `INSERT info_customer SET  ?`

    await connection.promise().query(sql,info);

    res.status(201).json({
      success: true,
      message: "Gửi yêu cầu báo giá thành công",
    });

  } catch (error) {
    console.error("Lỗi lưu khách hàng:", error);
const letters = new Set(["a","b","c"])
console.log(typeof(letters))
    res.status(500).json({
      success: false,
      message: "Lỗi server",
    });
  }
});
    

module.exports=router