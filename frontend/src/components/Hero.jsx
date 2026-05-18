import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#020617",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
        V Travels 🚀
      </h1>

      <p style={{ marginBottom: "20px", color: "#94a3b8" }}>
        Explore the world with comfort and style
      </p>

      <button
        onClick={() => navigate("/login")}
        style={{
          padding: "12px 25px",
          borderRadius: "25px",
          border: "none",
          background: "linear-gradient(45deg, #3b82f6, #9333ea)",
          color: "white",
          cursor: "pointer",
        }}
      >
        Book Your Journey
      </button>
    </div>
  );
}

export default Hero;