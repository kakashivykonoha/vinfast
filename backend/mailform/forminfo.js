const { MailtrapClient } = require("mailtrap");
const express=require('express')
const router=express.Router()
const connection=require('../connection/database')
require('dotenv').config()
const mailtoken =process.env.SMTP_USER
const TOKEN = mailtoken;
router.post('/customer/form2',async (req,res)=>{
 try {
  const body=req.body
     const info= await {name:body.name,phonenumber:body.phone,product:body.version,date:body.date}  
    
     const sql = `INSERT info_customer SET  ?`

    await connection.promise().query(sql,info);

    res.status(201).json({
      success: true,
      message: "Gửi yêu cầu báo giá thành công",
    })
  const mailtrap = new MailtrapClient({
  token: TOKEN, // You can create your API key here https://mailtrap.io/api-tokens
});

await mailtrap
  .send({
    from: { name: "Mailtrap Test", email: "hello@demomailtrap.co" },
    to: [{ email: "haihong.mitsubishi@gmail.com" }],
    subject: "Hello from Mailtrap Node.js",
    text: `Số điện thoại ${info.phonenumber} tên ${info.name} ngày ${info.date} xe ${info.product}`,
  })
 }
 catch(err){console.log(err)}
})

module.exports=router