
import "./program.css";

export default function ProgramsEC() {
  const promotions = [



    {
      title: "Miễn phí trước bạ",
      desc: "Miễn phí 100% lệ phí trước bạ",
    },
    {
      title: "Miễn phí sạc Pin",
      desc: "Đến ngày 10/02/2029",
    },
    {
      title: "Bảo hành xe",
      desc: "7 năm / 160.000 km",
    },
    {
      title: "Bảo hành Pin",
      desc: "8 năm / 160.000 km",
    },
  ];

  return (
    <div className="promotion-container">
      <h5>ƯU ĐÃI MUA XE</h5>

      <div className="promotion-grid">
        {promotions.map((item, index) => (
          <div className="light-border" key={index}>
            <div className="promotion-card">
              <h5>{item.title}</h5>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
