import { useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      user.email === "sample@gmail.com" &&
      user.password === "12345678"
    ) {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className="profile-container">
      {!loggedIn ? (
        <form
          className="login-card"
          onSubmit={handleLogin}
        >
          <h1>Login</h1>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error">{error}</p>
          )}

          <button type="submit">
            Login
          </button>

        </form>
      ) : (
        <div className="dashboard-card">
          <h1>Welcome User</h1>

          <p>Email: sample@gmail.com</p>

          <div className="dashboard-grid">
            <div className="dashboard-box">
              Cars Viewed: 12
            </div>

            <div className="dashboard-box">
              Test Drives: 3
            </div>

            <div className="dashboard-box">
              Services Booked: 2
            </div>
          </div>

          <button
            onClick={() =>
              setLoggedIn(false)
            }
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Profile;