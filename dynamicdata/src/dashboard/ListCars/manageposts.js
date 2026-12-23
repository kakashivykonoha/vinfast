
import './manageposts.css';
import { CiEdit } from "react-icons/ci"
import { AiFillPushpin } from "react-icons/ai"
import moment from 'moment';
import { MdDelete, MdPushPin } from "react-icons/md";
import {useEffect, useContext, useState,createContext } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { ProductContext } from '../../context/contextApi';
const domain=process.env.REACT_APP_Domain
const API=`${domain}/api/posts`

export default function Manageposts() {
const date = moment(new Date()).format('YYYY-MM-DD');

const [posts,setPosts]=useState([''])
const [SelectedNews,setSelectedNews] = useState(null);
const [loading,setLoading]=useState(true)
const [loading1,setLoading1]=useState(true)
const [err,setError]=useState(null)
const [err1,setError1]=useState(null)
const [Category,setCategory]=useState('')
const [FilterPosts,setFilterPosts]=useState([''])
const [ImgPosts,setImgPosts]=useState([''])
const [UpdatePost,setUpdatePost]=useState([''])
const [ImgSelected,setImgSelected]=useState([''])
const [UpdateImgPost,setUpdateImgPost]=useState([''])
const [Avatar,setAvatar]=useState('')
const [EditAvatar,setEditAvatar]=useState('')
const [CurrentPage,setCurrentPage]=useState(1)
const [PostsperPage,setPostsperPage]=useState(5)

const [AddtionalPhoto,setAdditionalPhoto]=useState('')
  const [value, setValue] = useState('');
  const [info, setInfo] = useState({
    title: '',
    date,
    category: ''
  });

const handleUpAvatar=(e)=>{
  setAvatar(e.target.files[0])
}
  const [ImgandDesc, setImgandDesc] = useState([
    { id: Date.now(), file: null, NoteImg: '' }
  ]);

  const option = useContext(ProductContext);
const toolbarOptions = [
  ['bold', 'italic', 'underline'],        // toggled buttons
  ['blockquote'],
  ['link'],

  [ { 'list': 'bullet' }],
  [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
  [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
  [{ 'font': [] }],
  [{ 'align': [] }],

  ['clean']                                         // remove formatting button
];
var module={toolbar:toolbarOptions}
/*    const a=[1,2,5,6,8,9]
a.forEach((item,index)=>a[index]=item+5)
const c=['']
a.forEach((item,index)=>c.push(item+5))
console.log(a) //(6) [6, 7, 10, 11, 13, 14] 
console.log(c) //(7) ['','10', '11', '13', '14', '15', '16']

 */
useEffect(()=>{
 const authen = { method: 'GET',
    headers: {
      "Content-Type":"application/json",
      "Accept": "application/json",
      "authorization":localStorage.getItem("jsontoken")}}

const fetchListPosts = async()=> {try {
const res= await fetch(API,authen);

if(res.status==500 ) throw new Error ("Vui lòng đăng nhập")    
const data=await res.json()

setPosts(data)
setFilterPosts(data)
setLoading(false)

} 
catch(err){setError(err.message)
    setLoading(false)

}}
const fetchImgPost = async()=> {try {
const res= await fetch(`${domain}/api/imgPosts`);
if(!res.ok) throw new Error ("Không lấy thông tin")    
const data=await res.json()
setImgPosts(data)
setLoading1(false)
} 
catch(err){setError1(err.message)
    setLoading1(false)

}
}
fetchListPosts()
fetchImgPost()
},[])
  // Kiểm tra nội dung bài viết chính
 

  // Thêm một ảnh và một ô ReactQuill
  const handleAdd = () => {setImgandDesc(prev => [...prev,{id: Date.now() ,file: null,NoteImg: ''}]);};
  // Chọn ảnh đúng dòng
  const handleFile = (e, id) => {
    const file = e.target.files[0];
   setImgandDesc(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, file }
          : item));};

  // Cập nhật nội dung ReactQuill đúng dòng
  const updateDesc = (id,e) => {setImgandDesc(prev =>prev.map(item =>item.id === id
          ? { ...item, NoteImg: e.target.value }
          : item
      )
    );
  };
// Xóa một ảnh và mô tả tương ứng
  const deleteImg = (id) => {
    setImgandDesc(prev =>
      prev.filter(item => item.id !== id)
    );
  };


  const handleChange = (e) => {
    setInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Gửi bài viết và ảnh lên backend
  const handleSubmit= (e,f)=>{
e.preventDefault()

if(!info.title||!value||!info.category) return
const formAvatar=new FormData()
const formData = new FormData();
formAvatar.append('singlephoto',Avatar)
formAvatar.append('id_category',info.category)
formAvatar.append('title',info.title)
formAvatar.append('date',info.date)
formAvatar.append('public',f)
formAvatar.append('desc',value)
const setting={
 method:"POST",
enctype:"multipart/formdata",
body:formAvatar}
const sendPost=async()=> {try {const res= await fetch(`${domain}/api/posts`,setting)
if(!res.ok) throw new Error("Gửi dữ  thất bại");
const data=await res.json()
alert('upload post success')
setInfo({title: '',date,category: ''})
setValue('')
setAvatar('')

const idpost= data[0].id_post 
  if (ImgandDesc.filter(item=>item.file==null).length>0||!idpost)  return   


 ImgandDesc.forEach(item => (
      
        formData.append('arraylist', item.file),
        formData.append('description', item.NoteImg),
        formData.append('id', idpost)
)) 

const sendListImage = async ()=>{try {const send= await fetch(`${domain}/api/imgposts`, {
             method: 'POST',
             body:formData,
             enctype:"multipart/formdata"
        })
if(!send.ok){throw new Error('lỗi gửi thông tin port')}        
if(send.status=="404"){throw new Error("lỗi 404 không tìm thấy")}
if(send.status=="500"){throw new Error("máy chủ không xử lý yêu cầu")}
const data=await send.json()
setPosts(data[0])
setFilterPosts(data[0])
setImgPosts(data[1])

alert('upload bài thành công')


}
catch(error){console.log(error.message)
  alert('gui thong tin that bai')
}
    }
   await sendListImage()     

}
catch(err){console.log(err.message)

  
}

}
sendPost()

}
const handleFilter=(id)=>{
  id==null?
  setFilterPosts(posts):
setFilterPosts(posts.filter(items=>items.id_category==id))

}
const handleRead=(id)=>{
setSelectedNews(posts.filter(item=>item.id_post==id))
setImgSelected(ImgPosts.filter(item=>item.id_post==id))

}
const handleSubmitAvatar=(e,id,title)=>{
  e.preventDefault()
  const avatar=new FormData()
  avatar.append("singlephoto",EditAvatar.file)
  avatar.append("title",title)
 const sendimgAvatar = async ()=>{try {
  const res= await fetch(`${domain}/api/avatarnews/${id}`, {
             method: 'POST',
             body:avatar})
if(!res.ok){throw new Error(" đã xảy ra lỗi")}
const data=await res.json()
setPosts(data)
setFilterPosts(data)
alert('upload ảnh thành công')
}
catch(error){alert(`${error.message}`)}
}
sendimgAvatar()
}
const handleSubmitEdit=(e)=>{
  const formData1 = new FormData()
  formData1.append('arraylist',AddtionalPhoto.file)
  formData1.append('description',AddtionalPhoto.desc)
  formData1.append('id',AddtionalPhoto.id_post)
e.preventDefault()

const settingPost={
 method:"PUT",
headers:{'Content-Type':'application/json'},
body:JSON.stringify(UpdatePost[0])}

const settingAdditionalImg={
 method:"POST",
body:formData1}

const postinfoEdit=()=>{
try {
 if(JSON.stringify(UpdatePost[0])!==JSON.stringify(SelectedNews[0])){
const fetchEditPost=async()=>{
 try { const res =await fetch(`${domain}/api/posts`,settingPost)
 if(!res.ok) throw new Error("thay đổi title dữ  thất bại")
  const data=await res.json()
  setPosts(data)
  setFilterPosts(data)
  setSelectedNews()
  setUpdatePost([''])
  alert(`change title post success`)
}
catch(err){alert(`${err.message}`)}
}
fetchEditPost()
}
 if(JSON.stringify(UpdateImgPost)!==JSON.stringify(ImgSelected)){
if(UpdateImgPost.filter(item=>item.file)){
 const a=UpdateImgPost.filter(item=>item.file)
const fd=new FormData()
 a.forEach(item => (
      
        fd.append('arraylist', item.file),
        fd.append('description',item.desc),
        fd.append('id', UpdatePost[0].id)
)) 
 const fetchEditImgDesc=async()=>{
 try { 
  const res =await fetch(`${domain}/api/imgPosts`,{
  method: 'POST',
             body:fd,
             enctype:"multipart/formdata"})

 if(!res.ok) throw new Error("update img failed")
  const data=await res.json()
  setImgPosts(data)
alert ('upload img success')
}
catch(err){alert(`delete failed ${err.message}`)}
}
fetchEditImgDesc()}
if(UpdateImgPost.find(item=>item.desc==''&&item.img=='')){
 const deleteImg=UpdateImgPost.filter(item=> item.desc==''&&item.img=='')
const deleteImgDesc=async()=>{
 try{ const res=await fetch(`${domain}/api/imgPosts`,{
    method:'DELETE',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(deleteImg[0])

  })
  if(!res.ok)throw new Error("delete img failed")
  const data=res.json()

}

catch(err){alert(`delete failed ${err.message}`)}
}
deleteImg()
}
if(UpdateImgPost.find(item=>!item.file)){
 const EditDesc=UpdateImgPost.filter(item=>!item.file)
const deleteImgDesc=async()=>{
 try{ const res=await fetch(`${domain}/api/imgPosts`,{
    method:'PUT',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(EditDesc)

  })
  if(!res.ok)throw new Error("Edit desc failed")
  const data=res.json()

}

catch(err){alert(`Edit failed ${err.message}`)}
}
deleteImg()
}
}
if(AddtionalPhoto.file){

const fetchEditImgDesc=async()=>{
 try { const res =await fetch(`${domain}/api/imgPosts`,settingAdditionalImg)
 if(!res.ok) throw new Error("bố sung ảnh thất bại")
  const data=await res.json()
 setSelectedNews('')
alert('additional img success')
}
catch(err){alert(`${err.message}`)}
}
fetchEditImgDesc('')
}

}
catch(err){console.log(err.message)}}
postinfoEdit()
}


const handleEdit=()=>{
setUpdatePost(SelectedNews)
setUpdateImgPost(ImgPosts.filter(item=>item.id_post==SelectedNews[0].id_post))
}
const handlePin=()=>{}
const deleteImgPosted=(id)=>{
  setUpdateImgPost(UpdateImgPost.map(img=>img.id_desc_img==id?{...img,img_upload:''}:img))
}
const handleUpdateQuill=(value)=>{

  setUpdatePost([{...UpdatePost[0],desc:value}])
}
const handleEditTitle=(e)=>{
  setUpdatePost([{...UpdatePost[0],title:e.target.value}])
}
const handleDeleteImgandPost=(id)=>{
  setUpdateImgPost(UpdateImgPost.map(item=>item.id_desc_img==id?({...item,desc_img:'',img_upload:''}):item))
}

const handleFileEdit=(e,id)=>{
  setUpdateImgPost(UpdateImgPost.map(item=>item.id_desc_img==id?{...item,file:e.target.files[0]}:item))
}
const handleFileAddPost=(e)=>{
  setAdditionalPhoto({file:e.target.files[0],id_post:UpdatePost[0].id_post})
}
const handleAdditonalPost=(e)=>{
  setAdditionalPhoto({...AddtionalPhoto,desc:e.target.value})
}
const handleFileavatarEdit=(e)=>{
  setEditAvatar({file:e.target.files[0]})
}
const handlepublic=(e,id)=>{
 const check=e.target.checked

 const sendpublic = async ()=>{try {const res= await fetch(`${domain}/api/posts/public`, {
             method: 'PUT',
             headers:{'Content-Type':'application/json'},
              body:JSON.stringify({check,id})})
if(!res.ok) throw new Error ('Can update public')
const data=await res.json()
setPosts(data)
setFilterPosts(data)}

catch(error){console.log(error.message)}
}
sendpublic()

} 
/* const [CurrentPage,setCurrentPage]=useState(1)
const [PostsperPage,setPostsperPage]=useState(5) */
const IndexofLastPost=CurrentPage*PostsperPage
const IndexofFirstPost=IndexofLastPost-PostsperPage
const currentPosts=posts.slice(IndexofFirstPost,IndexofLastPost)


return (<div>
    {err&&<>Vui long đăng nhập</>}
   {!err&&<div className="Post">
      <div className="uploadPost">
        <div className="session1">
<input name="title" type="text" placeholder="Tiêu đề"
            value={info.title}   onChange={handleChange} />
          {/* ReactQuill của bài viết chính */}
          <div className="EditContainer">
            <ReactQuill   modules= {module} 
  theme="snow" value={value} onChange={setValue}/>
            </div>
     <div className='avatarnew'>
      <p>Ảnh avatar new</p>
      <input  type='file' onChange={handleUpAvatar}></input>
      <p>Yêu cầu ảnh ngang</p>
      </div>       
<div>

<button type="button" className="addImg" disabled={ImgandDesc.filter(item=>item.file===null).length>0} onClick={handleAdd}>
              + Thêm ảnh
</button>
{ImgandDesc.map((item, index) => (<div className="uploadImgpost" key={item.id}><div>
  <input type="file" accept="image/*" disabled={!info.title||value==='<p></p>'} onChange={e => handleFile(e, item.id)}/>
{item.file && (<img src={URL.createObjectURL(item.file)} alt="Ảnh bài viết" style={{
                        height: '200px',
                        width: '200px',
                        objectFit: 'contain'}}/>)}</div>

<textarea  name="NoteImg" className="descriptionImg" disabled={item.file===null} onChange={(e)=>updateDesc(item.id, e)} rows='5'/>
{index>0 &&<button      className='buttondelete' type="button" onClick={() => deleteImg(item.id)}> <MdDelete/> </button>}</div>))}
          </div>
        </div>
        <div className="session2">
          <div className="Category">
            <form>
              <div>
{option.map(item => (<span className="Categoryoption" key={item.id}>
  <label>{item.namecar} {item.version}</label>
<input type="radio" name="category" value={item.id} checked={ String(info.category) === String(item.id)} onChange={handleChange}/>
  </span>))}
{[{ id: '2000', name: 'News' },{ id: '2001', name: 'Tech' },{ id: '2002', name: 'Movie' },{ id: '2003', name: 'China' },{ id: '2004', name: 'Piano' }].map(item => (<span
                    className="Categoryoption"
                    key={item.id}
                  ><label>{item.name}</label>
<input type="radio" name="category" value={item.id} checked={info.category === item.id} onChange={handleChange}/>
                  </span>
                ))}
              </div>

<button type="button" onClick={e => handleSubmit(e, 0)}>
                Lưu tạm
              </button>
<button type="button" onClick={e => handleSubmit(e, 1)}>
                Upload
              </button></form></div></div></div></div>}
         <div className='posts'>
     <h3>Quản lý bài viết</h3>
    {SelectedNews? 
<div className='containerEditRead'>     
     {SelectedNews&&<div className='ReadPost'>
      {UpdatePost[0].id_post!==SelectedNews[0].id_post?
    <div className='sessionRead'>  
<div onClick={() => setSelectedNews(null)} style={{cursor:'pointer',fontWeight:'bold',color:'blueviolet'}}>
            ← Quay lại
</div>

      <p style={{margin:'5px'}}> {SelectedNews[0].title} </p> 
        <ReactQuill  value={SelectedNews[0].desc}   readOnly="true" />
      {ImgPosts&&ImgPosts.filter(items=>items.id_post==SelectedNews[0].id_post).map(item1s=>
      <div style={{display:'flex',marginBottom:'5px'}}>
        <img src={item1s.img_upload}  style={{ height: 'auto', width: '45%'}}/>
        {item1s.desc_img}
      </div>)}

  <div style={{marginTop:'1%',marginLeft:'96%'}}>
  <button onClick={handleEdit} style ={{borderRadius:"25%"}}><CiEdit/></button>
  <button onClick={handlePin} style ={{borderRadius:"25%",}}><AiFillPushpin /></button>
      </div>
      </div>
      :
          <div className='sessionEdit'>  
<div onClick={() => setUpdatePost([''])} style={{cursor:'pointer',fontWeight:'bold',color:'blueviolet'}}>
            ← Hoàn tác
</div>

      <input value={UpdatePost[0].title} onChange={handleEditTitle} style={{margin:'5px'}}></input>
        <ReactQuill modules={module} theme='snow'  value={UpdatePost[0].desc} onChange={(newValue)=>handleUpdateQuill(newValue)}  />
      {ImgPosts&&ImgPosts&&UpdateImgPost.map(item1s=>
      <div style={{display:'flex',marginBottom:'5px',flexDirection:'row',gap:'20px',padding:'2px',width:'80%',border:'1px solid brown'}}>
        {!item1s.img_upload?
     <div style={{display:'flex',flexDirection:'column'}} ><input type='file'  onChange={(e)=>handleFileEdit(e,item1s.id_desc_img)}/>
     {item1s.file && (<img src={URL.createObjectURL(item1s.file)} alt="Ảnh bài viết" style={{
                        height: 'auto',
                        width: '170px',
                        objectFit: 'contain'}}/>)}
        </div>
          :
      <div>
        <img src={item1s.img_upload}  style={{ height: 'auto', width: '17px'}}/><div style={{cursor:'pointer'}} onClick={()=>deleteImgPosted(item1s.id_desc_img)}><MdDelete/></div>
        </div>
        }
        
        <textarea style={{flex:"2"}} value={item1s.desc_img}/>
        <div onClick={()=>handleDeleteImgandPost(item1s.id_desc_img)} style={{cursor:'pointer',backgroundColor:"rgba(121, 123, 252, 0.33)",width:'15px',height:'30px',margin:"5px",borderRadius:'5px'}}><MdDelete/></div></div>)}
<div style={{display:'flex'}}>
<input type="file" accept="image" onChange={handleFileAddPost}/>
{AddtionalPhoto.file && (<img src={URL.createObjectURL(AddtionalPhoto.file)} alt="Ảnh bài viết" style={{
                        height: 'auto',
                        width: '150p',
                        objectFit: 'contain'}}/>)}
<textarea disabled={!AddtionalPhoto.file} value={AddtionalPhoto.desc} name="NoteImg" className="descriptionImg" onChange={handleAdditonalPost}  rows='2'/> 
 <button style={{width:'fitcontent',height:'30px',borderRadius:'2%'
 }} onClick={()=>setAdditionalPhoto({file:'',desc:''})}>clear</button>
  </div>
  <div style={{marginTop:'1%',marginLeft:'90%'}}>
  <button type='submit' onClick={handleSubmitEdit} style ={{borderRadius:"10%"}}>Save</button>
  </div>
  </div>}
  </div>}
     </div>
     :
     <div className='containerList'>
     {!err&&!loading&&<div className='headerforCategory'><div onClick={()=>handleFilter(null)} className={FilterPosts.length===posts.length?'CategorySelected':''}>Tất cả</div>
     {option.map(item=><div className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==item.id).length===FilterPosts.length?"CategorySelected":""}onClick={()=>handleFilter(item.id)}>{item.namecar} {item.version}</div>)}
     <div className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==2000).length===FilterPosts.length?"CategorySelected":""}  onClick={()=>handleFilter(2000)}>News</div>
     <div 
     className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==2001).length===FilterPosts.length?"CategorySelected":""}
     onClick={()=>handleFilter(2001)}>Tech</div>
     <div 
     className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==2002).length===FilterPosts.length?"CategorySelected":""}
     onClick={()=>handleFilter(2002)}>Movie</div>
     <div 
     className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==2003).length===FilterPosts.length?"CategorySelected":""}
     onClick={()=>handleFilter(2003)}>China</div>
     <div 
     className={FilterPosts.length>0&&FilterPosts.filter(items=>items.id_category==2004).length===FilterPosts.length?"CategorySelected":""}
     onClick={()=>handleFilter(2004)}>Piano</div>
     </div>
     }
     <div className='List-postuploaded'>
     {!loading&&!err&&FilterPosts.map(item=>
     <div className='post-uploaded'>
     <h3>{item.title}{item.pin == 1 && <MdPushPin color="blue" />}</h3>
     
     <h5>Ngày đăng: {moment(item.date).format('DD-MM-YYYY')}</h5>
     <h5>Public: <input type='checkbox' checked={item.public==1} onClick={(e)=>handlepublic(e,item.id_post)}/></h5>
     {item.avatar_news?
     <img src={item.avatar_news} style={{marginLeft:'5%',width:'200px',aspectRatio:'6/4',borderRadius:'20px'}}/>
      :
      <div>
      <p>Ảnh avatar new</p>
      <input  type='file' onChange={(e)=>handleFileavatarEdit(e)}></input>
      <p>Yêu cầu ảnh ngang</p>
      <button disabled={!EditAvatar.file} type='submit' onClick={(e)=>handleSubmitAvatar(e,item.id_post,item.title)}>Upload avatar</button>
      </div>}    
     <button onClick={()=>handleRead(item.id_post)} style={{marginLeft:'auto',borderRadius:'5px'}}>đọc tiếp</button>
 
     
     </div>
     )} 
     </div>
     </div>}
     </div>

    </div>
  );
}


