import React from "react";
import '../css/header.css'

function Header(){
    return(
        <header>
                <div className="logo" id="header">
                  <a href="" className="logo">
                    YSF-HOTELS
                  </a>
                </div>
                <div className="home">
                  <a href="" className="home">
                    Home
                  </a>
                </div>
                <div className="rooms">
                  <a href="#rooms" className="rooms">
                    Rooms
                  </a>
                </div>
              </header>
    )
}

export default Header;