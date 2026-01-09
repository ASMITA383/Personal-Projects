import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./LoginPage.css";
function LoginPage({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();

  function handleLogin(event) {
    event.preventDefault();
    if (username === "Admin" && password === "Admin@123") {
      setIsAuthenticated(true);
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("username", username);
      navigate("/Dashboard");
    } else {
      alert("invalid credentials");
    }
  }
  return (
    <div className="loginform">
      <h1 className="login-header">Employee Management System</h1>
      <form>
        <label htmlFor="username" className="login-label">
          Username
        </label>
        <input
          id="username"
          type="text"
          value={username}
          className="login-input"
          onChange={(event) => setUsername(event.target.value)}
        />
        <label htmlFor="password" className="login-label">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          className="login-input"
          onChange={(event) => setPassword(event.target.value)}
        />
        <button className="loginbtn" onClick={handleLogin}>
          Login
        </button>
      </form>
    </div>
  );
}
export default LoginPage;
