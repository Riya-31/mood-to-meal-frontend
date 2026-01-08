import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    foodPreference: "",
    allergies: "",
    city: "",
  });

  const passwordsMatch =
    form.password &&
    form.confirmPassword &&
    form.password === form.confirmPassword;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const payload = {
      ...form,
      allergies: form.allergies
        ? form.allergies.split(",").map((a) => a.trim())
        : [],
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };

    try {
      await api.post("/api/auth/signup", payload);
      alert("Signup successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />
        {/* Password */}
        <div className="password-field">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <span
            className="toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {/* {showPassword ? "🙈" : "👁️"} */}
            {showPassword ? "👁️" : "🙈"}
          </span>
        </div>

        {/* Confirm Password */}
        <div className="password-field">
          <input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />
          <span
            className="toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Password Match Indicator */}
        {form.confirmPassword && (
          <p className={passwordsMatch ? "match success" : "match error"}>
            {passwordsMatch ? "✔ Passwords match" : "✖ Passwords do not match"}
          </p>
        )}

        <select name="foodPreference" onChange={handleChange}>
          <option value="">Food Preference</option>
          <option value="veg">Vegetarian</option>
          <option value="non-veg">Non-Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="all">All</option>

        </select>

        <input
          name="allergies"
          placeholder="Allergies (comma separated)"
          onChange={handleChange}
        />

        <input name="city" placeholder="City" onChange={handleChange} />

        <button type="submit">Signup</button>

        <div className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </div>
      </form>
    </div>
  );
};

export default Signup;
