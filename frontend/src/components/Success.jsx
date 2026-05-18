import "./Success.css";
import { useLocation } from "react-router-dom";

function Success() {

  const location = useLocation();

  const { bus, selectedSeats, totalPrice } =
    location.state;

  return (
    <div className="success-page">

      <div className="success-card">

        <h1>🎉 Ticket Booked Successfully</h1>

        <p>
          <strong>Bus:</strong> {bus.name}
        </p>

        <p>
          <strong>Route:</strong> {bus.route}
        </p>

        <p>
          <strong>Seats:</strong>{" "}
          {selectedSeats.join(", ")}
        </p>

        <p>
          <strong>Total Fare:</strong> ₹{totalPrice}
        </p>

        <p>
          <strong>Booking ID:</strong>
          {" "}
          VT{Math.floor(Math.random() * 100000)}
        </p>

      </div>

    </div>
  );
}

export default Success;