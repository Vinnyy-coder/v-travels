import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Booking from "./components/Booking";
import SeatSelection from "./components/SeatSelection";
import Success from "./components/Success";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Booking />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </>
  );
}

export default App;