import "./SeatSelection.css";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function SeatSelection() {

  const navigate = useNavigate();

  const location = useLocation();

  const bus = location.state;

  const bookedSeats = ["A2", "B3", "C1", "D4"];

  const allSeats = [
    "A1","A2","A3","A4",
    "B1","B2","B3","B4",
    "C1","C2","C3","C4",
    "D1","D2","D3","D4"
  ];

  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (seat) => {

    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {

      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );

    } else {

      setSelectedSeats([...selectedSeats, seat]);

    }
  };

  const totalPrice = selectedSeats.length * bus.price;

  return (
    <div className="seat-page">

      <div className="seat-layout">

        <h1>{bus.name} 🚍</h1>

        <div className="bus-grid">

          {allSeats.map((seat) => {

            let seatClass = "seat";

            if (bookedSeats.includes(seat)) {
              seatClass += " booked";
            }

            if (selectedSeats.includes(seat)) {
              seatClass += " selected";
            }

            return (
              <div
                key={seat}
                className={seatClass}
                onClick={() => handleSeatClick(seat)}
              >
                {seat}
              </div>
            );
          })}

        </div>
      </div>

      <div className="booking-summary">

        <h2>Booking Summary</h2>

        <p>
          <strong>Bus:</strong> {bus.name}
        </p>

        <p>
          <strong>Route:</strong> {bus.route}
        </p>

        <p>
          <strong>Selected Seats:</strong>{" "}
          {selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : "None"}
        </p>

        <p>
          <strong>Total Price:</strong> ₹{totalPrice}
        </p>

        <button
          disabled={selectedSeats.length === 0}
          onClick={() =>
            navigate("/success", {
              state: {
                bus,
                selectedSeats,
                totalPrice,
              },
            })
          }
        >
          Confirm Booking
        </button>

      </div>

    </div>
  );
}

export default SeatSelection;