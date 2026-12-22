import { useState } from "react";
import API from "./api";

function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      if (isSignup) {
        await API.post("/resumes/register/", {
          username,
          email,
          password,
        });

        setMessage("Account created successfully! Please log in.");
        setIsSignup(false);
        setPassword("");
      } else {
        const response = await API.post("/api/token/", {
          username,
          password,
        });

        onLogin(response.data.access, response.data.refresh);
      }
    } catch (err) {
      const data = err.response?.data;

      if (data) {
        const firstError = Object.values(data).flat()[0];
        setError(firstError || "Something went wrong.");
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>{isSignup ? "Create Account" : "Welcome Back"}</h1>

        <p>
          {isSignup
            ? "Start your career journey with Career Compass."
            : "Continue your career journey with Career Compass."}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />

          {isSignup && (
            <>
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </>
          )}

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            minLength={8}
            required
          />

          <button type="submit">
            {isSignup ? "Create Account →" : "Login →"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        {message && <p>{message}</p>}

        <p>
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              setMessage("");
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;