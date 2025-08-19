import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Later replace with Cognito/Auth API
    if (email && password) {
      localStorage.setItem("cq_user", "true"); // store login state
      navigate("/dashboard"); // redirect to dashboard
    } else {
      alert("Please enter valid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-regal-offwhite">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 border border-regal-beige">
        <h2 className="text-3xl font-bold text-regal-burgundy mb-6 text-center">
          Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-regal-beige rounded-lg focus:ring-2 focus:ring-regal-gold outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-regal-beige rounded-lg focus:ring-2 focus:ring-regal-gold outline-none"
          />
          <button
            type="submit"
            className="w-full bg-regal-gold text-regal-black font-semibold py-2 rounded-lg shadow hover:bg-regal-burgundy hover:text-white transition"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-regal-black text-center">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-regal-burgundy font-medium hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
