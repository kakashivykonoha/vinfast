require('dotenv').config()
const connection=require('../connection/database')
const authen=require('../loginauthentication/login') 
const express=require('express')
const mysql=require('mysql2')
const router=express.Router()
var cors = require('cors');
const cloudinary=require(`../cloudinary/cloudinary`)
const url_frontend=process.env.URL_FRONTEND
router.use(cors({origin:`${url_frontend}`}))

 
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
/* router.get("*") */
router.post('/api/product',(req,res)=>{
   
  const productCars=req.body;
       

    const specs=Object.keys(productCars);
  let insertvalue=`INSERT INTO carsintro SET ?`;
connection.query(insertvalue,productCars,function(err,result){
  if(err){console.log(err)} else {
    console.log(' data insert');
    res.status(201).json('them new product thanh cong')
  }})}) 
   router.post('/api/products/title/specifilist',(req,res)=>{
    const specifilistSend=req.body;


 let table=`CREATE TABLE IF NOT EXISTS children_spec (id_children_spec int(11) AUTO_INCREMENT primary key,children_spec_depth int,description_eng varchar(200),description_vn varchar(200),children_specinfo varchar(200),id_parent int,id_product int)`;
connection.query(table,function(err){
if(err){console.log(err)} else {
  if(err){console.log(err)}else if (Array.isArray(specifilistSend)){

specifilistSend.forEach(item=>{
let queries='INSERT INTO children_spec SET ?'

connection.query(queries,item,function(err,result){
  if(err){console.log(err)} else  {
    console.log('data specifilication success ');
  }})})}
else {
let insertvalue=`INSERT INTO children_spec SET ?`;
connection.query(insertvalue,specifilistSend,function(err,result){
  if(err){console.log(err)} else {
    console.log(' data insert Object of children spec');
  }})
}

}})  
}) 

  //chỗ này để sử dụng delete
 /* router.post('/api/product/title/specifilist',(req,res)=>{
    const specifilistSend=req.body;
    const specs=Object.keys(specifilistSend);
  
    

let table=`CREATE TABLE IF NOT EXISTS children_spec (id_children_spec int(11) AUTO_INCREMENT primary key,children_spec_depth int,description_eng varchar(200),description_vn varchar(200),children_specinfo varchar(200),id_parent int,id_product int)`;
connection.query(table,function(err){
if(err){console.log(err)} else {
  if(err){console.log(err)}else{
    let insertvalue=`INSERT INTO children_spec SET ?`;
connection.query(insertvalue,specifilistSend,function(err,result){
  if(err){console.log(err)} else {
    console.log(' data insert');
  }})}}})})   */

router.get('/api/products' ,authen.authenToken,(req,res)=>{
/*    const authHeader=req.headers["authorization"] 
  console.log(authHeader)  */
  connection.query(`select id,namecar,version,price,internal_name,public from carsintro ORDER BY namecar `,
    function(err,result){
      if(err){console.log(err)}
    else{
console.log("return API list cars success")
      res.json(result)
    }
})
})
router.get('/api/checkbox/:id',(req,res)=>{
const id=req.params.id

 const mysql=`select *from carsintro where id=?`
  connection.query(mysql,[id],
    function(err,result){
      if(err){console.log(err)}
    else{
const name=result[0].namecar
let mysql2=`select*from carsintro where namecar=?`
connection.query(mysql2,[name],(err,result2)=>{
  if(err){console.log(err)}
  else {
  
    res.json(result2)
  }
})
      
    }
}) 
})
router.get('/api/product/:id',authen.authenToken,function(req,res){
  const id=req.params.id
 
  connection.query(`select*from carsintro WHERE id=${id}`,
    function(err,result){
      if(err){ console.log(err)}
  else {
  console.log(`id ${id} created product ${result[0].namecar} ${result[0].version} API success`)
      res.json(result)
    
     
    }}) 
}) 


router.post('/api/products/titles',(req,res)=>{
  const title=req.body
  let mysql=`INSERT INTO cartitlespec SET ?`
  connection.query(mysql,title,
    function(err,result){
      if(err){console.log(err)}
      else
{  
  console.log('Add title success')
connection.query(`select*from cartitlespec`,(err,result)=>{
  if(err){console.log(err)}
  else {
    res.json(result)
  }
})}})
}) 

router.get('/api/titles',(req,res)=>{
connection.query(`select*from cartitlespec`,
    function(err,result){
      if(err) {console.log(err)}
  else {
  console.log('Get API Parent success')
      res.json(result)
    }})
})

 router.get('/api/products/title/specifilist/:id',(req,res)=>{
  const id=req.params.id
  connection.query(`select description_eng,children_spec_depth,
    description_vn,children_specinfo,id_children_spec,
    description_vn,id_parent from children_spec WHERE id_product=${id} ORDER BY id_parent`,
    function(err,result,field){
      if(err){console.log(err)}
      else {
  
  console.log(`${id} created children API success`)
      res.json(result)
    }})
})
 router.delete('/api/product/title/specifilist/:id',(req,res)=>{
  const id_product=req.params.id
  const id_spec=req.body.id
  connection.query(`DELETE FROM children_spec WHERE id_children_spec=${id_spec}`,
    function(err,result){
      if(err){console.log(err)}
  {
    const mysql=`select description_eng,children_spec_depth,
    description_vn,children_specinfo,id_children_spec,
    description_vn,id_parent from children_spec WHERE id_product=${id_product} ORDER BY id_parent`
  /* console.log(`Delete ${req.body.children_specinfo} children success`) */
connection.query(mysql,(err,result2)=>{
  if(err){console.log(err)}
else {
  res.json(result2)
}
})
}
    }) 
})
router.put('/api/product/title/specifilist/:id',(req,res)=>{
  const idproduct=req.params.id
  const id_spec=req.body[0].id_children_spec
  const values = req.body[0].children_specinfo
  let sql=`UPDATE children_spec SET children_specinfo=? WHERE id_children_spec=${id_spec}`

  connection.query(sql,[values],function(err,result){
      if(err) {console.log(err)}
  else
  { var mysql2=`select description_eng,children_spec_depth,
    description_vn,children_specinfo,id_children_spec,
    description_vn,id_parent from children_spec 
    WHERE id_product=${idproduct} ORDER BY id_parent`
connection.query(mysql2,(err,result)=>{
  if(err){console.log(err)}
  else {
res.json(result)
  console.log(`UPDATE thông số thành công`)
  }})}})})
router.get('/api/products/title/specifilistunique',(req,res)=>{
connection.query(`SELECT distinct  description_eng,id_parent,description_vn  FROM children_spec  WHERE children_spec_depth=1 ORDER BY id_parent ASC`,
    function(err,result,field){
      if(err) {console.log(err)};
  
  console.log(` created children API option unique `)
      res.json(result)
    })
})
// trả về thông số con
router.get('/api/products/title/grandspecifilistunique',(req,res)=>{
connection.query(`select distinct description_eng,description_vn from children_spec WHERE children_spec_depth=2 order by description_vn ASC`,
    function(err,result,field){
      if(err) {console.log(err)}
  
  console.log(` created grand children API option unique `)
      res.json(result)
    })
})
router.get('/api/products/title/specifilistchild/:id',(req,res)=>{
  const id=req.params.id
  connection.query(`select description_eng,description_vn,id_children_spec,description_vn from children_spec WHERE (id_product=${id} AND  children_specinfo IS NULL)`,
    function(err,result,field){
      if(err) {console.log(err)}
        else {
  console.log(`${id} created API grandchildren success`)
      res.json(result)
}})
}) 


router.put('/api/product/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const a = req.body;
       const sql = `UPDATE carsintro SET ? WHERE id = ${id}`;

        await connection.promise().query(sql,a);
    const result = await connection.promise().query(
            `SELECT * FROM carsintro WHERE id = ${id}`);
const result1 = await connection.promise().query(
            `SELECT * FROM carsintro ORDER BY namecar`);

        res.json([result[0],result1[0]]);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Update product failed',
            error: err.message
        });
    }
});  
router.get('/api/uploadslider',(req,res)=>{
let sql=`SELECT id_slider,Link,Link_resize,public_id,title,Link_Navigate,X,Y FROM homeslider`
connection.query(sql,(err,result)=>{
if(err){res.status(400).json({message:err.message})}
else{

  res.status(200).json(result)
}
})}) 
router.put('/api/uploadslider', async (req, res) => {
    try {
        const id= await req.body.id_slider
        const title =await req.body.title
        const Link_Navigate =await req.body.Link_Navigate
const update= await {title:title,Link_Navigate:Link_Navigate}
        await connection.promise().query(
            `UPDATE homeslider SET ? WHERE id_slider = ${id}`,update)

        const [data] = await connection.promise().query('SELECT * FROM homeslider')

        res.json(data)

    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
})
router.put('/api/uploadslider/coortitle/:id', async (req, res) => {
    try {

        const id= await req.params.id
        
        const XY =await req.body

        await connection.promise().query(
            `UPDATE homeslider SET ? WHERE id_slider = ${id}`,XY)

        const [data] = await connection.promise().query('SELECT X,Y FROM homeslider')

        res.json(data)

    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
}) 
router.delete('/api/uploadslider',async(req,res)=>{
try{

let id=await req.body.id
let url= await req.body.url
let public_id= await req.body.public_id
cloudinary.api.delete_resources_by_prefix(public_id)
const sql=`DELETE FROM homeslider WHERE id_slider=${id}`
const delImgSql=await connection.promise().query(sql)
const sql2=`SELECT id_slider,Link,public_id,Link_resize FROM homeslider`
const result=await connection.promise().query(sql2)
res.status(200).json(result[0])

}
catch(err){
  console.log(err)
  res.status(400).json({message:err.message})}})

  



router.get('/api/uploadlistproduct/:id',(req,res)=>{
   var id=req.params.id
   connection.query(`select*from arraylistphoto WHERE id_product=${id} and color_classification=0`,
    function(err,result){
      if(err){
        console.log(err)
      }
  else{
      res.json(result)
      console.log(`get thanh cong API list ảnh`)
    }
})
})
router.delete('/api/uploadlistproduct/:id',async(req,res)=>{
  try{
    
    const body = req.body;
    console.log(body)
    const idproduct=req.params.id
    const public_id=req.body.public_id
    const idarraylistphoto=req.body.idarraylistphoto
   
   if (!idarraylistphoto||!public_id) {
      return res.status(400).json({
        message: "Thiếu id ảnh hoặc public_id",
      });
    }
    await cloudinary.uploader.destroy(public_id);
    const sql = `DELETE FROM arraylistphoto WHERE idarraylistphoto = ${idarraylistphoto}`
await connection.promise().query(sql)
const result=await connection.promise().query(`select*from arraylistphoto WHERE id_product=${idproduct} and color_classification=0`)

res.status(201).json(result[0])  

}
  catch(err){console.log(err)}})
router.get('/api/uploadimagebycolor/:id',(req,res)=>{
   var id=req.params.id
   connection.query(`select*from arraylistphoto WHERE id_product=${id} and color_classification=1`,
    function(err,result){
      if(err){  console.log(err)
      }
  else{
      res.json(result)
      
    }
})
})
router.put('/api/uploadimagebycolor/moneyversion/:id',async (req,res)=>{
  try { var id=req.params.id
   var body=await req.body[0]
   var idproduct=await req.body[1]

  await connection.promise().query(`UPDATE arraylistphoto SET ? WHERE idarraylistphoto=${id}`,body)
const result=await connection.promise().query(`select*from arraylistphoto WHERE id_product=${idproduct} and color_classification=1`)   
res.status(200).json(result[0])
}
  catch(err){console.log(err)}
  })
router.put('/api/uploadimagebycolor/:id',async(req,res)=>{
try {
  const idproduct=req.params.id
  const a= await req.body

const x= await req.body.check?1:0
const mysql=`UPDATE arraylistphoto SET available=${x} where idarraylistphoto=${a.idcolor}`
await connection.promise().query(mysql)
const mysql2=`select*from arraylistphoto WHERE id_product=${idproduct} and color_classification=1`
const result=await connection.promise().query(mysql2)
await res.status(201).json(result[0])
}
catch(err){console.log(err)}
})
  router.get('/api/photo/avatar/:id',(req,res)=>{
   var id=req.params.id
   connection.query(`select avatar from carsintro WHERE id=${id}`,
    function(err,result){
      if(err){
        console.log(err)
      }
  else{
      res.json(result)
      console.log(`get thanh cong API avatar`)
    }
})
})
router.get('/api/colors',(req,res)=>{
  connection.query('select*from color',(err,result)=>{
    if(err){res.status(400).json({message:err.message})}
    else{
      res.status(201).json(result)
    
    }
  })
})



.get('/api/posts',authen.authenToken,(req,res)=>{
  const mysql=`SELECT* FROM post`
connection.query(mysql,(err,result)=>{
if(err){console.log(err)}
else {
  res.json(result)
}
})
})
.put('/api/posts',async (req,res)=>{
 try{
  const body=req.body
  const a={title:req.body.title,desc:req.body.desc}
  const id=req.body.id_post
const sql=`update post set ? where id_post=${id}`
  await connection.promise().query(sql,a)
  const result= await connection.promise().query(`select*from post`)

  res.status(201).json(result[0])
  console.log(result[0])

}
catch(err){console.log(err)}
})
router.get('/api/imgPosts',async (req,res)=>{
  const mysql=`SELECT* FROM imgposts`
connection.query(mysql,(err,result)=>{
if(err){console.log(err)}
else {
  res.json(result)
}
})
})
router.put('/api/imgPosts',async (req,res)=>{
  const mysql=`SELECT* FROM imgposts`
connection.query(mysql,(err,result)=>{
if(err){console.log(err)}
else {
  res.json(result)
}
})
})

router.get('/api/promotions',(req,res)=>{
  const mysql=`SELECT DISTINCT name_promotions,info_name,level,category FROM promotion_programs`
  connection.query(mysql,(err,result)=>{
    if(err){console.log(err)}
    else {
    
      res.json(result)
    }
  })
}

)


router.get('/api/promotions/:id',(req,res)=>{
  const id=req.params.id
  console.log(id)
  const mysql=`SELECT * FROM promotion_programs where product_id=${id}`
  connection.query(mysql,(err,result)=>{
    if(err){console.log(err)}
    else {
      res.json(result)
    }
  })
}

)
router.put('/api/promotions',async(req,res)=>{
try{const a=await req.body.update
console.log(a)
const id_promotion=a.id
const id_product=a.product_id
const b={info_name:a.info_name,active:a.active,category:a.category,level:a.level}

let sql=`UPDATE promotion_programs SET? WHERE id=${id_promotion}`
const Update= await connection.promise().query(sql,b)
const sql2=`SELECT *FROM promotion_programs where product_id=${id_product}`
const result=await connection.promise().query(sql2)
res.json(result[0])
}


catch(err){
  console.log(err)
  res.status(400).json({message:err.message})}
})
router.post('/api/promotions',async(req,res)=>{
try{const a=await req.body  

const id=await req.body.product_id

let sql=`INSERT promotion_programs SET ?`
const Update= await connection.promise().query(sql,a)
const sql2=`SELECT * FROM promotion_programs where product_id=${id}`
const result=await connection.promise().query(sql2)
res.json(result[0])
console.log(result)
}


catch(err){
  console.log(err)
  res.status(400).json({message:err.message})}
})
router.delete('/api/promotions',async(req,res)=>{
try{

const a=await req.body

const a1=a.id_promotion
const a2=a.id_product
console.log(req.body)
let sql=`DELETE FROM promotion_programs WHERE id=${a1}`
const Del= await connection.promise().query(sql)
const sql2=`SELECT * FROM promotion_programs where product_id=${a2}`
const result=await connection.promise().query(sql2)
res.json(result[0])
}
catch(err){
  console.log(err)
  res.status(400).json({message:err.message})}
})

router.get('/api/reels',function(req,res){

 
  connection.query(`select*from reels`,
    function(err,result){
      if(err){ console.log(err)}
  else {
  
      res.json(result)
    
     
    }}) 
})

router.post('/api/addfeature',(req,res)=>{
const a =req.body
const column=req.body.form.name
console.log(a)
const sql=`ALTER TABLE carsintro
ADD COLUMN
${column} BOOLEAN DEFAULT FALSE`
connection.query(sql,(err,result)=>{
  if(err){console.log(err)}
  else{
      if(result.length==0){res.status(404).json({message:"Chưa cập nhật cột"})}
    else{
      const sql2=`SELECT ${column} FROM carsintro WHERE id=${a.id}`
    connection.query(sql2,(err1,result1)=>{
if(err1){console.log(err1)}
else{
  console.log(result1)
  res.json(result1[0])
}
    })}
  }

})
})



router.get('/api/addfeature/:id',(req,res)=>{
const id=req.params.id
      const sql2=`SELECT camera360,FullADAS,recoginition_signtraffic FROM carsintro WHERE id=${id}`
    connection.query(sql2,(err1,result1)=>{
if(err1){console.log(err1)}
else{
  console.log(result1[0])
  res.json(result1[0])
}
    })})
router.put('/api/addfeature/:id',(req,res)=>{
const id=req.params.id
const body=req.body
      const sql1=`UPDATE carsintro SET ${body.name}=${body.active}  WHERE id=${id}`
    connection.query(sql1,(err1)=>{
if(err1){console.log(err1)}
else{
  const sql2=`SELECT camera360,FullADAS,recoginition_signtraffic FROM carsintro WHERE id=${id}`
  connection.query(sql2,(err2,result1)=>{
if(err1){console.log(err2)}
else {
res.status(201).json(result1[0])
console.log(result1[0])
}

})}})})
    
module.exports=router