import "./footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <h4>VINFAST THỊNH CƯỜNG</h4>

                <p>
                    VinFast THỊNH CƯỜNG là website bán và giới thiệu sản phẩm
                    chính thức của VinFast Việt Nam.
                </p>

                <p>
                    Hơn thế nữa, Khi mua xe tại VInfast Thịnh Cường chúng tôi sẽ Bảo hành pin không giới hạn số KM
                </p>

                <div className="footer-contact">
                    <p>
                        <strong>Địa chỉ:</strong> Tầng 1 TTTM Vincom Smart City,
                        P Tây Mỗ, Q Nam Từ Liêm, HN
                    </p>

                    <p>
                        <strong>Hotline:</strong>{" "}
                        <a href="tel:0969246936">0969246936</a>
                    </p>
                </div>
                <p className="footer-note">
                    Thông tin, hình ảnh, các tiện ích trên website này và trong
                    tài liệu bán hàng chỉ mang tính chất tương đối và có thể
                    được điều chỉnh theo quyết định của hãng tại từng thời điểm
                    đảm bảo phù hợp với thực tế. Các thông tin, cam kết chính
                    thức sẽ được quy định cụ thể tại Hợp đồng mua bán. Việc
                    kinh doanh và bảo hành sẽ theo quy định của hãng và của đại lý.
                </p>
                <p className="footer-note">
                    Trang web này có thu thập thông tin cá nhân nhằm mục đích
                    tư vấn sản phẩm. Khi cung cấp thông tin qua bất kỳ biểu mẫu
                    đăng ký nào, quý khách nên chắc chắn đã hoàn toàn hiểu và
                    đồng ý.
                </p>
                <p className="footer-security">
                    Mọi thông tin của khách hàng sẽ được hệ thống bảo mật hoàn
                    toàn và sử dụng đúng mục đích.
                </p>
            </div>
        </footer>
    );
}