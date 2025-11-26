import { Link, useNavigate, useParams } from "react-router-dom";
import delux from "../assets/delux.jpg";
import plusdelux from "../assets/PlusDelux.jpg";
import kingdelux from "../assets/KingDelux.jpg";
import "../css/roomDetail.css";

import { useEffect, useState } from "react";

function RoomDetail() {
  const navigate = useNavigate();

  const HandleFormSubmit = (e) => {
    e.preventDefault();
    navigate("/thanks", {
      state: {
        visiter: formDatas,
        room: currentRoom,
      },
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formDatas, setFormDatas] = useState({
    Name: "",
    id: "",
    persons: "1",
    night: "1",
    mail: "",
    tel: "",
  });

  const handleChange = (e) => {
    setFormDatas({
      ...formDatas,
      [e.target.name]: e.target.value,
    });
  };

  const isFull = formDatas.mail.trim() !== "" && formDatas.tel.trim() !== "";

  const { id } = useParams();
  const RoomData = {
    delux: {
      img: delux,
      name: "DELUX ROOM",
      price: "$100",
    },
    "plus-delux": {
      img: plusdelux,
      name: "PLUS DELUX ROOM",
      price: "$200",
    },
    "king-delux": {
      img: kingdelux,
      name: "KING DELUX ROOM",
      price: "$300",
    },
  };

  const currentRoom = RoomData[id];
  if (!currentRoom) {
    return (
      <div>
        PAGE NOT LOADING...
        <Link to="/">Back</Link>
      </div>
    );
  }

  return (
    <>
      <div className="ContainerBody">
        <div className="Container" id="billArea">
          <div className="RoomInfo">
            <div className="RoomImg">
              <img src={currentRoom.img} alt="" />
            </div>
            <div className="RoomName">{currentRoom.name}</div>
            <div className="RoomPrice">
              {currentRoom.price}{" "}
              <span className="spanPerNight">per night</span>
            </div>
          </div>
          <form onSubmit={HandleFormSubmit}>
            <div className="Reservation">
              <div className="visiterInfo">
                <input
                  name="Name"
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="Name"
                />
                <input
                  name="id"
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="ID"
                />
              </div>
              <div className="visitersNumbers">
                <label>Number of Visitors : </label>
                <input
                  name="persons"
                  onChange={handleChange}
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="number"
                />
                <label>Number of Night : </label>
                <input
                  name="night"
                  onChange={handleChange}
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="number"
                />
              </div>

              <div className="mail-Tel">
                <input
                  name="mail"
                  onChange={handleChange}
                  required
                  placeholder="MailAdress@email.com"
                  type="email"
                />
                <input
                  name="tel"
                  type="tel"
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  placeholder="Tel"
                  title="Enter without a leading '0'"
                />
              </div>
            </div>

            <button
              className="submitButton"
              type="submit"
              style={{ visibility: isFull ? "visible" : "hidden" }}
            >
              Confirm
            </button>
          </form>
        </div>
        <div className="explainWarning">
          <p>
            After filling in the information, we will send you the payment
            method via email for your security. If you do not receive an email,
            you can <a href="https://ysfcelik.com/" target="_blank">click here</a> to allow us to contact you via
            SMS or to speak with our Customer Representative.
          </p>
        </div>
      </div>
    </>
  );
}
export default RoomDetail;
