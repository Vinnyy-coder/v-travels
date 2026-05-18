import "./Navbar.css";
import { useState } from "react";

function Navbar() {

  const [showLogin, setShowLogin] = useState(false);

  const [username, setUsername] = useState("");

  const [inputName, setInputName] = useState("");

  const [email, setEmail] = useState("");

  const handleLogin = () => {

    if (inputName.trim() === "") return;

    setUsername(inputName);

    setShowLogin(false);

    setInputName("");

    setEmail("");
  };

  return (
    <>

      <nav className="navbar">

        <h1 className="logo">
          V Travels
        </h1>

        <ul className="nav-links">

          <li>Home</li>

          <li>Booking</li>

          <li
            onClick={() => setShowLogin(true)}
            className="login-btn"
          >
            {username ? `Welcome ${username}` : "Login"}
          </li>

        </ul>

      </nav>

      {showLogin && (

        <div className="login-overlay">

          <div className="login-modal">

            <h2>Login Account</h2>

            <input
              type="text"
              placeholder="Enter Name"
              value={inputName}
              onChange={(e) =>
                setInputName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <button onClick={handleLogin}>
              Login
            </button>

            <span
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ✖
            </span>

          </div>

        </div>
      )}

    </>
  );
}

export default Navbar;