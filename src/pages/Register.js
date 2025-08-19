import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // TODO: Replace with Cognito/Auth later
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-regal-offwhite">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 border border-regal-beige">
        <h2 className="text-3xl font-bold text-regal-burgundy mb-6 text-center">
          Register
        </h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 border border-regal-beige rounded-lg focus:ring-2 focus:ring-regal-gold outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-regal-beige rounded-lg focus:ring-2 focus:ring-regal-gold outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border border-regal-beige rounded-lg focus:ring-2 focus:ring-regal-gold outline-none"
          />
          <button
            type="submit"
            className="w-full bg-regal-gold text-regal-black font-semibold py-2 rounded-lg shadow hover:bg-regal-burgundy hover:text-white transition"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-sm text-regal-black text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-regal-burgundy font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
