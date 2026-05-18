import "./Booking.css";
import { useNavigate } from "react-router-dom";

function Booking() {

  const navigate = useNavigate();

  const buses = [
    {
      id: 1,
      name: "Shivneri Express",
      route: "Pune ➜ Mumbai",
      departure: "07:00 AM",
      price: 500,
    },
    {
      id: 2,
      name: "Raj Travels",
      route: "Delhi ➜ Jaipur",
      departure: "09:30 AM",
      price: 700,
    },
    {
      id: 3,
      name: "VRL Travels",
      route: "Bangalore ➜ Hyderabad",
      departure: "11:00 AM",
      price: 1200,
    },
    {
      id: 4,
      name: "Orange Travels",
      route: "Chennai ➜ Goa",
      departure: "01:15 PM",
      price: 950,
    },
    {
      id: 5,
      name: "Neeta Travels",
      route: "Mumbai ➜ Surat",
      departure: "04:00 PM",
      price: 650,
    },
    {
      id: 6,
      name: "KPN Travels",
      route: "Kerala ➜ Bangalore",
      departure: "08:30 PM",
      price: 1100,
    },
  ];

  return (
    <div className="booking-page">

      <h1 className="booking-title">
        Book Your Journey 🚌
      </h1>

      <div className="search-box">
        <input type="text" placeholder="From" />
        <input type="text" placeholder="To" />
      </div>

      <div className="bus-container">

        {buses.map((bus) => (

          <div className="bus-card" key={bus.id}>

            <h2>{bus.name}</h2>

            <p>
              <strong>Route:</strong> {bus.route}
            </p>

            <p>
              <strong>Departure:</strong> {bus.departure}
            </p>

            <h3 className="price">
              ₹ {bus.price}
            </h3>

            <button
              onClick={() =>
                navigate("/seat-selection", {
                  state: bus,
                })
              }
            >
              Book Seat
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Booking;