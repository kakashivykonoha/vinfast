
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import ReactQuill,{Quill} from 'react-quill-new';


import 'react-quill-new/dist/quill.snow.css';

import {useContext} from "react"


import { ProductContext } from '../../../context/contextApi';

function PostDemo(){
    const date=moment(Date.now()).format("YYYY-MM-DD") 
    const [value,setValue] = useState('');
    const [info, setInfo] = useState({title:'',date:date,category:''});
    
    const [posts,setPosts]=useState([])
    const [file,setFile]=useState('')
const [description,setDescription]=useState()

const [NoteImg,setNoteImg]=useState('')
const [ImgandDesc,setImgandDesc]=useState([{file:'',NoteImg:''}])
    
const ValuesDescRef = useRef(['']);
  const quillRef = useRef();

  useEffect(() => {
    }, [NoteImg]);
  console.log(ValuesDescRef.current)
const option=useContext(ProductContext)
   
const intergrateNotetoImg=(f)=>{
    console.log(NoteImg)
setImgandDesc(ImgandDesc.map((item,index)=>(index===f?{file:item.file,NoteImg:NoteImg}:item)))    

}




const handleAdd=()=>{
    setImgandDesc([...ImgandDesc,{file:'',NoteImg:''}])
}

const handleChange=(e)=>{
     setInfo({...info,[e.target.name]:e.target.value}) 
}
console.log(ImgandDesc[0])
console.log(ImgandDesc)
console.log(NoteImg)
console.log(ValuesDescRef.current)
    return (
        
        <div className="Post">
    
            <div className="title"></div>
            <div className="content"></div>
<div className='uploadPost'>
<div className='session1'>           

<input onChange={handleChange} name='title' type='text' placeholder='Tiêu đề'></input>
<div className='EditContainer'>
<ReactQuill  name='description' theme="snow"   value={value} onChange={setValue}   />
</div>

<div > 
    <button  className='addImg' onClick={handleAdd}>+ Thêm ảnh</button>



{ImgandDesc.map((item,index)=>
    <div  className='uploadImgpost'>
<div><input  type="file"  ></input>
{item.file&&<img src={URL.createObjectURL(item.file)} alt='anh' style={{height: "200px",width:'200px'}}/>}
</div>
<ReactQuill ref={el=>ValuesDescRef.current[index]=el}    className='descriptionImg' value={NoteImg} theme="snow" onChange={setNoteImg} />
</div>
)}
</div>
</div>
<div className='session2'>

<div className='Category'>
    <form>



<button type='submit' >Lưu tạm</button>
<button type='submit'>Upload</button>
</form>
</div>

</div>
</div>


</div>

    )
}
export default PostDemo