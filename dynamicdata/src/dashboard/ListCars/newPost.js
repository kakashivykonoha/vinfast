
import './manageposts.css';
import moment from 'moment';
import { MdDelete } from "react-icons/md";
import { useContext, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

import { ProductContext } from '../../context/contextApi';
const domain=process.env.REACT_APP_Domain
function ManagePosts() {
  const date = moment().format('YYYY-MM-DD');

  const [value, setValue] = useState('');
  const [info, setInfo] = useState({
    title: '',
    date,
    category: ''
  });


  const [ImgandDesc, setImgandDesc] = useState([
    { id: Date.now(), file: null, NoteImg: '' }
  ]);

  const option = useContext(ProductContext);

  // Kiểm tra nội dung bài viết chính
 

  // Thêm một ảnh và một ô ReactQuill
  const handleAdd = () => {
    setImgandDesc(prev => [
      ...prev,
      {
        id: Date.now() ,
        file: null,
        NoteImg: ''
      }
    ]);
  };

  // Chọn ảnh đúng dòng
  const handleFile = (e, id) => {
    const file = e.target.files[0];
    if (!file) return;

    setImgandDesc(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, file }
          : item
      )
    );
  };

  // Cập nhật nội dung ReactQuill đúng dòng
  const updateDesc = (id, newValue) => {
    setImgandDesc(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, NoteImg: newValue }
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
  console.log(ImgandDesc)

  const handleChange = (e) => {
    setInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Gửi bài viết và ảnh lên backend
  const handleSubmit= (e,f)=>{

e.preventDefault()

if(!info.title||!value) return

const setting={
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify([info,value,f])}
const sendPost=async()=> {try {const res= await fetch(`${domain}/api/posts`,setting)
if(!res.ok) throw new Error("Gửi dữ liệu thất bại");
const data=await res.json()
console.log(data)
console.log("Gửi data thành công")
}
catch(err){console.log(err.message)

  
}}
sendPost()
}

  return (
    <div className="Post">
      <div className="uploadPost">
        <div className="session1">
          <input
            name="title"
            type="text"
            placeholder="Tiêu đề"
            value={info.title}
            onChange={handleChange}
          />

          {/* ReactQuill của bài viết chính */}
          <div className="EditContainer">
            <ReactQuill
              theme="snow"
              value={value}
              onChange={setValue}
            />
          </div>

          <div>
            <button
              type="button"
              className="addImg"
              disabled={ImgandDesc.filter(item=>item.File===null)}
              onClick={handleAdd}
            >
              + Thêm ảnh
            </button>

            {ImgandDesc.map((item, index) => (
              <div className="uploadImgpost" key={item.id}>
   

                <div>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={!info.title||value==='<p></p>'}
                    onChange={e => handleFile(e, item.id)}
                  />

                  {item.file && (
                    <img
                      src={URL.createObjectURL(item.file)}
                      alt="Ảnh bài viết"
                      style={{
                        height: '200px',
                        width: '200px',
                        objectFit: 'contain'
                      }}
                    />
                  )}
                </div>

                {/* Mỗi ảnh có ReactQuill riêng */}
                <ReactQuill
                  theme="snow"
                  className="descriptionImg"
                  value={item.NoteImg}
                  readOnly={!info.title.trim() }
                  onChange={newValue =>
                    updateDesc(item.id, newValue)
                  }
                />

                <button
                className='buttondelete'
                  type="button"
                  onClick={() => deleteImg(item.id)}
                >
                  <MdDelete/>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="session2">
          <div className="Category">
            <form>
              <div>
                {option?.map(item => (
                  <span
                    className="Categoryoption"
                    key={item.id}
                  >
                    <label>
                      {item.namecar} {item.version}
                    </label>

                    <input
                      type="radio"
                      name="category"
                      value={item.id}
                      checked={
                        String(info.category) === String(item.id)
                      }
                      onChange={handleChange}
                    />
                  </span>
                ))}

                {[
                  { id: '2000', name: 'News' },
                  { id: '2001', name: 'Tech' },
                  { id: '2002', name: 'Movie' }
                ].map(item => (
                  <span
                    className="Categoryoption"
                    key={item.id}
                  >
                    <label>{item.name}</label>
                    <input
                      type="radio"
                      name="category"
                      value={item.id}
                      checked={info.category === item.id}
                      onChange={handleChange}
                    />
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={e => handleSubmit(e, 0)}
              >
                Lưu tạm
              </button>

              <button
                type="button"
                onClick={e => handleSubmit(e, 1)}
              >
                Upload
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


