import { useNavigate } from "react-router-dom";
import { useState } from "react";


export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // static admin check
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("role", "admin");
      navigate("/dashboard");
    } else {
      alert("Invalid login details");
    }
  }


  <form onSubmit={handleLogin}>
  <input 
    type="email"
    placeholder="Admin email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input 
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button type="submit">Login</button>
</form>



  return (
    
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#1a1a2e"
    }}>

      <div style={{
        width: 350,
        padding: 30,
        borderRadius: 12,
        boxShadow: "0 0 20px rgba(18, 91, 201, 0.1)",
        background: "#d4dcecff",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: 20 }}>Admin Login</h2>

        <form onSubmit={handleLogin}>
          <input
            style={{
              width: "100%",
              padding: 10,
              fontSize: 16,
              marginBottom: 12,
              borderRadius: 6,
              border: "1px solid #ddd"
            }}
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            style={{
              width: "100%",
              padding: 10,
              fontSize: 16,
              marginBottom: 20,
              borderRadius: 6,
              border: "1px solid #ddd"
            }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button type="submit" style={{
            width: "100%",
            padding: 12,
            fontSize: 16,
            background: "#1a73e8",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer"
          }}>
            Login
          </button>
        </form>
      </div>

    </div>
  );
}
