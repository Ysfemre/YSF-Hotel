import { useLocation } from "react-router-dom";
import "../css/thanks.css";
import html2pdf from "html2pdf.js";

function Thanks() {
  const location = useLocation();
  const Data = location.state;
  if (!Data)
    return (
      <div>
        Not Data <Link to="/">Home</Link>
      </div>
    );

  const { visiter, room } = Data;

  const pdfDownload = () => {
    const element = document.getElementById("billInfoDetail");
    const randomNumberLimit = 1000000;
    const settings = {
      margin: 10,
      filename: `reservation-${visiter.Name}${Math.floor(
        Math.random() * randomNumberLimit
      )}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: [170,140], orientation: "portrait" },
    };

    html2pdf().set(settings).from(element).save();
  };
  const RoomName = room.name;
  const PersonName = visiter.Name;

  const TotalPerson = visiter.persons ? parseInt(visiter.persons) : 1;

  const RoomPrice = room.price ? parseInt(room.price.replace(/\D/g, "")) : 0;

  const TotalNight = visiter.night ? parseInt(visiter.night) : 1;

  const TotalPrice = RoomPrice * TotalNight * TotalPerson;
  const datetime = new Date().toLocaleString("tr-TR");

  return (
    <>
      <div className="ThanksContainerBody">
        <div className="thanksContainer">
          <a className="HomePageButton" href="#/">
            Go To Home Page
          </a>
          <h1>We have sent you an email regarding your reservation.📬</h1>

          <div id="billInfoArea">
            <h2>
              Dear {PersonName}, We look forward to welcoming you to our hotel
              and serving you. We wish you a pleasant stay in advance. 🤩
            </h2>
            <h2>
              <button className="BillPdfButton" onClick={pdfDownload}>
                Download reservation information.⬇️
              </button>
            </h2>
            <div id="billInfoDetail">
              <h2>Reservation Information :</h2>
              <p>The person making the reservation : {PersonName}</p>
              <p>Room Name : {RoomName}</p>
              <p>Room Price per night : {RoomPrice}</p>
              <p>Total Nights : {TotalNight}</p>
              <p>Total Person : {TotalPerson}</p>
              <p>Total Price : ${TotalPrice}</p>
              <p>{datetime}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Thanks;
