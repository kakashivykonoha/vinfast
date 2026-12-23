const cloudinary = require('cloudinary').v2;
require('dotenv').config()
var secret= process.env.tokenofcloudinary 
var key= process.env.keycloud
cloudinary.config({
    cloud_name:'dfpgpcaso',
    api_key:key,
    api_secret:secret
})
module.exports=cloudinary
