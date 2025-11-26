import React from "react";
import '../css/contact.css'
function Contact() {
  return (
    <div className="Contact">
      <div className="mail">
        Mail : <a href="mailto:xxx@gmail.com">Send Mail</a>
      </div>
      <div className="tel">
        <a target="_blank" href="http://ysfcelik.com">ysfcelik.com</a>
      </div>
    </div>
  );
}

export default Contact;
