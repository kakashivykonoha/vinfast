import './frontendpost.css'
import ReactQuill from 'react-quill-new'; 
           
import { useState,useEffect } from "react"
const domain=process.env.REACT_APP_Domain

const PostsforProduct=({id_product})=>{
const [listPosts,setPosts]=useState([])
const [Error,setError]=useState(false)
console.log(`${domain}/frontend/posts/${id_product}`)
useEffect(()=>{
//try catch để block error
 const fetchcarouselImg = async()=> {try {
const res= await fetch(`${domain}/frontend/posts/${id_product}`);
if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
setPosts(data)
}
catch(err){setError(err.message)
}

}
fetchcarouselImg()
},[])
console.log(listPosts)
return(
    <div className='section-posts'>
     {Error&&<div>{Error}</div>}
     
         {!Error&&listPosts.length>1&&listPosts[0].map((post)=>
        <div className='titlepostfontend'>
            <h3 style={{backgroundColor:"blue",color:"white",padding:'5px',width:'fit-content',borderRadius:'12px',marginLeft:"2%"}}>{post.title}</h3>
            <ReactQuill   value={post.desc} readOnly={true} theme="bubble" />
            <div className={listPosts&&listPosts.length>1?"containerpost-img-muti":"containerpost-img-single"}>
                {listPosts.length>1&&listPosts[1].filter(items=>items.id_post==post.id_post).map(item=>
                     <div className={listPosts.length>1?"post-img-muti":"post-img-single"} ><img  src={item.img_upload} alt={item.desc_img} />
                     <h5>{item.desc_img}</h5>
                     </div>
                )}
            </div>
        </div>)} 
        <div >
    </div> 
</div>)
}

export default PostsforProduct