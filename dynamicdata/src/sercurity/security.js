
import React, { useState } from "react";

export default function LegalPage() {
  const [activeTab, setActiveTab] = useState("privacy");

  const sections = {
    privacy: [
      {
        title: "01. Thông tin chúng tôi thu thập",
        content: `Website có thể thu thập họ tên, số điện thoại, email và các thông tin khách hàng cung cấp khi gửi yêu cầu tư vấn, báo giá hoặc đăng ký lái thử.`
      },
      {
        title: "02. Mục đích sử dụng thông tin",
        content: `Thông tin được sử dụng để liên hệ tư vấn sản phẩm, gửi báo giá, hỗ trợ khách hàng, xử lý yêu cầu đăng ký lái thử và cải thiện chất lượng dịch vụ.`
      },
      {
        title: "03. Chia sẻ thông tin",
        content: `Chúng tôi không mua bán thông tin cá nhân của khách hàng. Thông tin chỉ được chia sẻ khi cần thiết để cung cấp dịch vụ, theo yêu cầu hợp pháp hoặc khi khách hàng đồng ý.`
      },
      {
        title: "04. Lưu trữ và bảo vệ thông tin",
        content: `Chúng tôi áp dụng các biện pháp phù hợp nhằm bảo vệ thông tin cá nhân khỏi việc truy cập, sử dụng hoặc tiết lộ trái phép.`
      },
      {
        title: "05. Quyền của khách hàng",
        content: `Khách hàng có thể yêu cầu kiểm tra, cập nhật, chỉnh sửa hoặc xóa thông tin cá nhân theo quy định pháp luật.`
      },
      {
        title: "06. Cookie và công nghệ theo dõi",
        content: `Website có thể sử dụng cookie hoặc công nghệ tương tự để ghi nhớ tùy chọn và cải thiện trải nghiệm truy cập.`
      },
      {
        title: "07. Liên hệ",
        content: `Nếu có câu hỏi liên quan đến việc xử lý thông tin cá nhân, khách hàng có thể liên hệ với chúng tôi qua thông tin liên hệ được công bố trên website.`
      }
    ],

    terms: [
      {
        title: "01. Giới thiệu",
        content: `Website được xây dựng nhằm cung cấp thông tin về sản phẩm ô tô VinFast, chương trình ưu đãi, giá bán và dịch vụ tư vấn khách hàng.`
      },
      {
        title: "02. Phạm vi dịch vụ",
        content: `Website cung cấp thông tin tham khảo và hỗ trợ khách hàng gửi yêu cầu tư vấn. Việc đặt mua xe, ký hợp đồng và thanh toán được thực hiện theo quy trình chính thức với đơn vị bán hàng có thẩm quyền.`
      },
      {
        title: "03. Giá bán và chương trình ưu đãi",
        content: `Giá bán, khuyến mại và các chính sách được đăng tải nhằm mục đích tham khảo. Nội dung có thể thay đổi theo thời điểm, khu vực và chính sách của nhà sản xuất hoặc đơn vị phân phối.`
      },
      {
        title: "04. Thông tin tư vấn và tính khoản vay",
        content: `Các thông tin tính toán khoản vay, lãi suất và khoản thanh toán hàng tháng chỉ mang tính chất ước tính, không phải cam kết cho vay của ngân hàng.`
      },
      {
        title: "05. Trách nhiệm người dùng",
        content: `Người dùng cam kết cung cấp thông tin chính xác khi sử dụng biểu mẫu liên hệ và không sử dụng website cho mục đích vi phạm pháp luật.`
      },
      {
        title: "06. Quyền sở hữu trí tuệ",
        content: `Nội dung, hình ảnh và thiết kế trên website thuộc quyền sở hữu của chủ sở hữu tương ứng. Không được tự ý sao chép hoặc sử dụng cho mục đích thương mại khi chưa được cho phép.`
      },
      {
        title: "07. Liên kết bên thứ ba",
        content: `Website có thể chứa liên kết đến các website bên thứ ba. Chúng tôi không chịu trách nhiệm về nội dung hoặc chính sách của những website đó.`
      },
      {
        title: "08. Thay đổi điều khoản",
        content: `Chúng tôi có quyền cập nhật nội dung điều khoản sử dụng khi cần thiết. Các thay đổi sẽ được công bố trên website.`
      }
    ]
  };

  const currentSections = sections[activeTab];

  return (
    <div style={{
      background: "#fff",
      color: "#171717",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "65px 25px"
      }}>
        <div style={{
          borderBottom: "1px solid #ddd",
          paddingBottom: "35px"
        }}>
          <p style={{
            fontSize: "12px",
            letterSpacing: "3px",
            color: "#888"
          }}>
            VINFAST THỊNH CƯỜNG / LEGAL
          </p>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 68px)",
            fontWeight: "400",
            letterSpacing: "-2px",
            margin: "25px 0"
          }}>
            Thông tin pháp lý<span style={{ color: "#aaa" }}>.</span>
          </h1>

          <p style={{
            color: "#777",
            fontSize: "15px",
            lineHeight: 1.8,
            maxWidth: "650px"
          }}>
            Các chính sách và điều khoản nhằm minh bạch cách thức
            website hoạt động và bảo vệ quyền lợi của khách hàng.
          </p>
        </div>

        <div style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          borderBottom: "1px solid #ddd",
          marginTop: "30px"
        }}>
          {[
            { id: "privacy", label: "CHÍNH SÁCH BẢO MẬT" },
            { id: "terms", label: "ĐIỀU KHOẢN SỬ DỤNG" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: "none",
                background: "none",
                padding: "15px 0",
                cursor: "pointer",
                fontSize: "12px",
                letterSpacing: "1px",
                color: activeTab === tab.id ? "#111" : "#999",
                borderBottom: activeTab === tab.id
                  ? "2px solid #111"
                  : "2px solid transparent",
                fontWeight: activeTab === tab.id ? "bold" : "normal"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) 2.5fr",
          gap: "60px",
          paddingTop: "45px"
        }}>
          <div>
            <p style={{
              fontSize: "11px",
              letterSpacing: "2px",
              color: "#999"
            }}>
              DOCUMENT
            </p>

            <h2 style={{
              fontSize: "25px",
              fontWeight: "400",
              lineHeight: 1.4
            }}>
              {activeTab === "privacy"
                ? "Chính sách bảo mật"
                : "Điều khoản sử dụng"}
            </h2>

            <p style={{ color: "#999", fontSize: "12px" }}>
              Cập nhật: 30/10/2026
            </p>
          </div>

          <div>
            {currentSections.map((section, index) => (
              <div
                key={index}
                style={{
                  padding: "0 0 30px",
                  marginBottom: "30px",
                  borderBottom: "1px solid #eee"
                }}
              >
                <h3 style={{
                  fontSize: "19px",
                  fontWeight: "500",
                  marginBottom: "15px"
                }}>
                  {section.title}
                </h3>

                <p style={{
                  color: "#666",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  margin: 0
                }}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: "1px solid #ddd",
          paddingTop: "25px",
          color: "#888",
          fontSize: "12px"
        }}>
          VINFAST THỊNH CƯỜNG © 2026
        </div>
      </div>
    </div>
  );
}
