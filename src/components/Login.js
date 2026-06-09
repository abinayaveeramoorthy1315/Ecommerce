
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login(props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
const login = () => {

  console.log("Username =", username);
  console.log("Password =", password);

  if(username === "admin" && password === "admin123"){
    alert("Admin Login Success");
    props.setIsLoggedIn(true);
    props.setRole("admin");
    localStorage.setItem("isLoggedIn", "true");
     localStorage.setItem("role", "admin");
    navigate("/admin");
  }

  else if(username === "abi" && password === "12345"){
    alert("User Login Success");
    props.setIsLoggedIn(true);
    props.setRole("user");
    
localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("role", "user");

    navigate("/products");
  }

  else{
    alert("Invalid Username or Password");
  }
};
 

  return (
    <div className="login-container">

      <div className="login-box">

        <h2>Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <button onClick={login}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;