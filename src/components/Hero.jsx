import React from "react";
import hotelimg from "../assets/hotel.jpg";
import greyimg from "../assets/grey-background.jpg";
import '../css/hero.css'

function Hero() {
  return (
    <div className="image">
      <img className="imgHotel" src={hotelimg} alt="" />
      <img className="greyimg" src={greyimg} alt="" />
      <div className="Explore">
        <button onClick={() => window.location.href = "#rooms"} class="Explore-Button">
          <span class="spn2">
            A reliable, affordable hotel experience surrounded by nature
          </span>
        </button>
      </div>
    </div>
  );
}
export default Hero;