const multer=require('multer')
const { CloudinaryStorage } = require('multer-storage-cloudinary-v2');
const cloudinary=require(`../cloudinary/cloudinary`)

const Diskstorage =multer({
    storage:multer.diskStorage({destination:function(req,file,callback){
 //var b= req.params.typephoto;
 if(file.fieldname==="arraylist"){callback(null,'./upload/images/')}else{callback(null,'./upload/single/')} },
  filename:function(req,file,callback){
        //đặt tên file null kiểu cú pháp cmnr
    callback(null,`${Date.now()}-${file.originalname}`)
    
    }
})}) 
const parser=multer({storage:new CloudinaryStorage({
cloudinary,// pass .v2 — works for both v1 and v2 SDKs
params: {
folder: 'demo',
public_id: (req, file) => `${Date.now()}-${file.originalname}`,
},
})})

module.exports={Diskstorage,parser}