import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-container">

      {/* Form */}
      <div className="contact-form">
        <h2>Đăng ký tư vấn</h2>
        <p>Để lại thông tin, chúng tôi sẽ liên hệ với bạn.</p>

        <form>
          <input type="text" placeholder="Họ và tên" required />

          <input type="tel" placeholder="Số điện thoại" required />

          <input type="email" placeholder="Email" />

          <select defaultValue="">
            <option value="" disabled>
              Chọn dòng xe quan tâm
            </option>
            <option>VF 3</option>
            <option>VF 5</option>
            <option>VF 6</option>
            <option>VF 7</option>
            <option>VF 8</option>
            <option>VF 9</option>
          </select>

          <textarea placeholder="Nội dung cần tư vấn..." rows="3" />

          <button type="submit">Gửi thông tin</button>
        </form>
      </div>

      {/* Google Map */}
      <div className="contact-map">
        <h3>Địa chỉ showroom</h3>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d215.8180205826062!2d105.75403714353386!3d21.00547887135265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x313453a0d0994953%3A0xe8d1da5425e0b7b2!2zVmluZ mFzdCBTbWFydCBDaXR5LCBLxJBUIFZpbmhvbWVzIFNtYXJ0IENpdHksIFTDonkgTeG7lywgSMOgIE7hu5lpIDEwMDAwMCwgVmnhu4d0IE5hbQ!3m2!1d21.005551399999998!2d105.75426379999999!4m5!1s0x313453a0d0994953%3A0xe8d1da5425e0b7b2!2zVmluZmFzdCBTbWFydCBDaXR5LCBLxJBUIFZpbmhvbWVzIFNtYXJ0IENpdHksIFTDonkgTeG7lywgSMOgIE7hu5lpIDEwMDAwMCwgVmnhu4d0IE5hbQ!3m2!1d21.005551399999998!2d105.75426379999999!5e1!3m2!1svi!2s!4v1793594902814!5m2!1svi!2s"
          title="VinFast Smart City"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

    </div>
  );
}

export default Contact;