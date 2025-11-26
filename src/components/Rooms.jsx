import React from "react";
import delux from "../assets/delux.jpg";
import PlusDelux from "../assets/PlusDelux.jpg";
import KingDelux from "../assets/KingDelux.jpg";
import '../css/room.css'
import { Link } from "react-router-dom";

function Rooms() {
  return (
    <div className="Rooms" id="rooms">
      <div className="Rooms-Tittle">ROOMS</div>
      <div className="RoomsCards">
        <Link to="/room/delux" className="Delux lux">
          <div className="Delux-img-container">
            <img className="Delux-img" src={delux} alt="" />
          </div>
          <div className="roomName">DELUX</div>
          <div className="choose">
            <div className="nightPrice">
              $100 <span>per Night</span>
            </div>
            <button className="chooseButton">Choose</button>
          </div>
        </Link>
        <Link to="/room/plus-delux" className="PlusDelux lux">
          <div className="Delux-img-container">
            <img className="Delux-img" src={PlusDelux} alt="" />
          </div>
          <div className="roomName">PLUS DELUX</div>
          <div className="choose">
            <div className="nightPrice">
              $200 <span>per Night</span>
            </div>
            <button className="chooseButton">Choose</button>
          </div>
        </Link>
        <Link to="/room/king-delux" className="KingDelux lux">
          <div className="Delux-img-container">
            <img className="Delux-img" src={KingDelux} alt="" />
          </div>
          <div className="roomName">KING DELUX</div>
          <div className="choose">
            <div className="nightPrice">
              $300 <span>per Night</span>
            </div>
            <button className="chooseButton">Choose</button>
          </div>
        </Link>
      </div>
    </div>
  );
}
export default Rooms;
