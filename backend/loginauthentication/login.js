const jwt=require('jsonwebtoken')
const connection=require('../connection/database')
const bcryptjs=require("bcryptjs");
const express=require('express')

require('dotenv').config()
const url_frontend =process.env.URL_FRONTEND
const router=express.Router()
var cors = require('cors');
router.use(cors({origin:`${url_frontend}`}))
var secret= process.env.Access_token_secret 
var emailadmin=process.env.emailadmin
router.post('/login',(req,res)=>{
const sql=`select*from admin WHERE email=?`
const data=req.body;
connection.query(sql,[data.email],(err,result)=>{
    if(err){ res.send({success:false,Login:"Lỗi"})}

    if(result.length>0){
        bcryptjs.compare(data.password,result[0].password).then(function(correct){
if(correct){

const accessToken=jwt.sign({name:"honghaiauto"},secret,{expiresIn:'1d'})


res.json({success:true,accessToken})

} else {
    res.json({success:false,Login:"Sai mật khẩu"})
}})}
        else{
       return res.json({success:false,Login:"Email không đúng"})    }
})})
 function authenToken(req,res,next){
    const authorizationHeader=req.headers["authorization"]
    if(!authorizationHeader){ res.sendStatus(401)
        
    }
    else {jwt.verify(authorizationHeader,secret)
next()
    }
    
}  




/* con.query("SELECT * FROM admin", function (err, result, fields){    
if(err){console.log(err)}
else {
    var a=result.find(user=>user.email===check.adminemail&&user.password===check.adminpassword)
console.log(a)
if(a){
    console.log("login success");}
else{
    console.log('kiem tra lai pass')
}    
}})  */

/* connection.connect(function(err){
    if(err) throw err;
    bcryptjs.genSalt(10, async (err, salt) => {
   await bcryptjs.hash(process.env.passWordAdmin, salt, function(err, hash){
if (err) throw err;
      connection.query("SELECT * FROM admin", function (err, result, fields){
            if (err) throw err;
    console.log(bcryptjs.compare(result.password));
      }
  }) */
/* bcryptjs.genSalt(14,(err,salt)=>
bcryptjs.hash(process.env.passWordAdmin,salt,function(err,hash){
    if (err) throw err;
connection.query("SELECT * FROM admin",function(err,result,fields){
    if(bcryptjs.compare(result[0].password,process.env.passWordAdmin)){
        console.log(`Đã tìm được admin `)
    } else {
        const adminvalue={email:emailadmin,password:hash}
 let sql=`insert into admin SET ?`;
    connection.query(sql,adminvalue,function(err){
        if(err) {console.log(err)}
        console.log('Tạo admin thành công')
    })
    }

})

}
))
 */

    /* const hash= bcryptjs.hashSync(process.env.passWordAdmin,salt)
    const adminvalue={email:emailadmin,password:hash}
    connection.query("SELECT * FROM admin", function (err, result, fields) {
    if (err) throw err;
console.log(bcryptjs.compare(result.password),hash); */
   /*  let sql=`insert into admin SET ?`;
    connection.query(sql,adminvalue,function(err){
        if(err) {console.log(err)}
        console.log('Tạo admin thành công')
    }) */

 
/* connection.connect(function(err){
    if (err) throw err;
      connection.query("SELECT * FROM admin", function (err, result, fields) {
    if (err) throw err;
    console.log(bcryptjs.compare(result.password));
})}) */
module.exports={authenToken:authenToken,
    router:router
}