import "./style/contact.css";
import "../Layouts/style/back.css";

function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>

      <p className="desc">
        You can connect with Maraki Restaurant through our social media pages.
        Click any link below to visit our official profiles.
      </p>

      <div className="contact">
        <a href="https://www.fb.com/l/6lp1kJRRR" target="_blank">
          Facebook
        </a>
        <a
          href="https://www.instagram.com/getnetamare16?utm_source=qr&igsh=MTNmenlyeTZ4anJ1dg=="
          target="_blank"
        >
          Instagram
        </a>
        <a href="https://t.me/Getnet_amare" target="_blank">
          Telegram
        </a>
        <a href="https://github.com/getnet2017" target="_blank">
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/getnetamare?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
        >
          LinkedIn
        </a>
      </div>
      {/* <div className="back">
        <a href="header2">Back </a>
      </div> */}
    </div>
  );
}

export default Contact;
