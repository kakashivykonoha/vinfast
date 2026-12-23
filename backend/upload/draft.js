/*  */
//bắt đầu tư đây Cloudinary
 /* async function main() {
  // Upload a remote image (a local file path works the same way)
  const result = await cloudinary.uploader.upload(

    './upload/images/vf5yellow-1787305802983.png',
    
    { public_id: 'quickstart-sample' }
  );
  console.log(`Uploaded: ${result.public_id}`);

  // Build a 400x400 auto-cropped URL with automatic format and quality
  const url = cloudinary.url(result.public_id, {
    width: 400,
    height: 400,
    crop: 'fill',
    gravity: 'auto',
    fetch_format: 'auto',
    quality: 'auto',
    secure: true
  });
  console.log(`Optimized URL: ${url}`);
}

main().catch((error) => {
  console.error(`Quick start failed: ${error.message}`);
  console.error('Check that CLOUDINARY_URL is set (Console > Settings > API Keys).');
  process.exitCode = 1;
}); */

/* router.post('/api/uploadslider',parser.single('singlephoto'),async(req,res)=>{
try {

var image=  await req.file
var date=   req.body.Date
var type=  req.body.TYPE
const uploadtocloudinary=await cloudinary.uploader.upload(`${image.url}`,{
  asset_folder:'vinfast/sliderhome'
},{public_id:'image.public_id'})
 var url= await uploadtocloudinary.url
 var deleteMulter=await cloudinary.uploader.destroy(`${image.url}`)
const mysql= await `INSERT INTO arraylistphoto (Link, Date,TYPE) VALUES ?`
const Upmysql= await  connection.query(mysql,[[[url,date,type]]])

console.log(uploadtocloudinary)
}
catch(error){
  return res.status(400).json({
    messenger:error.messenger

  })
}
})  */

/* 

 cloudinary.uploader.upload(
    `${result.url}`,{pubtlic_id:Date.now()},(err,result)=>{
      if(err){console.log(`up không thành công slide ${err}`)}
      else {console.log(`up thanh công ảnh slide`);
        var a = {avatar:result.url}
      let sql=`INSERT arraylistphoto SET ? WHERE id=${id}`;
connection.query(sql,a,function(err){
  if (err) throw err;
  console.log(`avartar with ${id} updated`)
})  
}}
)}) 
router.post('/api/uploadslider',parser.single('singlephoto'),async(req,res)=>{
  try{
    const image=req.file
    const result= await cloudinary.uploader.upload(img)
  }
}) */

/* chỗ này set đường dẫn và tên file */

