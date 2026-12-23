
import "./zalo.css";
import zalo from './zalo.jpg'


const ZaloButton = () => {
  const zaloLink = "https://zalo.me/0969246936";

  return (
    <a
      href={zaloLink}
      className="zalo-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat với chúng tôi qua Zalo"
      title="Chat Zalo"
    >
      <img
        src={zalo}
        alt="Zalo"
      />
    </a>
  );
};

export default ZaloButton;
