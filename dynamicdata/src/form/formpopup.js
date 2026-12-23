import './formpopup.css'
import { useState } from "react";
import moment from 'moment';
import image from './Capture.jpg'; // with import
const domain=process.env.REACT_APP_Domain
export default function FormPopUp() {
    const date = moment().format('YYYY-MM-DD');
  const [info, setInfo] = useState({
    name: "",
    phone: "",
    version: "",
    date
  });

  const handleChange = (e) => {
    setInfo({
      ...info,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(`${domain}/customer/form2`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(info),
    });

    if (!response.ok) {
      throw new Error("Gửi thông tin báo giá thất bại!");
    }

    const data = await response.json();

    console.log("Gửi thành công:", data);
    alert("Gửi yêu cầu báo giá thành công!");

    // Xóa dữ liệu form sau khi gửi thành công
    setInfo({
      name: "",
      phone: "",
      version: "",
    });

  } catch (error) {
    console.error("Lỗi gửi form:", error);
    alert("Không thể gửi yêu cầu báo giá. Vui lòng thử lại!");
  }
}

  return (
    <form onSubmit={handleSubmit} className="formpopup">
   <div className='imgform'>
   <img src={image}></img>
</div>
<div className='mainform'>
      <label>Tên của bạn</label>
      <input
        type="text"
        maxLength="40"
        name="name"
        value={info.name}
        onChange={handleChange}
        placeholder="Tên của bạn"
        required
      /> 

      <label>Số điện thoại</label>
      <input
        type="tel"
        name="phone"
        value={info.phone}
        onChange={handleChange}
        placeholder="Nhập số điện thoại"
        required
      />

      <label>Xe đang quan tâm</label>
      <input
        type="text"
        name="version"
        value={info.version}
        onChange={handleChange}
        placeholder="Nhập phiên bản xe"
        
      />

      <button type="submit">Nhận thông tin </button>
      </div>
    </form>
    
  );
}
