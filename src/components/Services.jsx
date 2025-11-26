import React from "react";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import '../css/services.css'

function Services() {
  return (
    <div className="services">
      <div className="cheap">
        <div className="icon">
          <i className="bi bi-coin"></i>
        </div>
        <div className="explain">
          Extremely affordable pricing for every budget
        </div>
      </div>
      <div className="clean">
        <div className="icon">
          <i className="bi bi-bluesky"></i>
        </div>
        <div className="explain">A clean and orderly structure and layout.</div>
      </div>
      <div className="smile">
        <div className="icon">
          <i className="bi bi-emoji-smile-fill"></i>
        </div>
        <div className="explain">100% customer satisfaction</div>
      </div>
      <div className="wifi">
        <div className="icon">
          <i className="bi bi-wifi"></i>
        </div>
        <div className="explain">
          Unlimited Wi-Fi service with speeds of at least 300 Mbit
        </div>
      </div>
    </div>
  );
}
export default Services;