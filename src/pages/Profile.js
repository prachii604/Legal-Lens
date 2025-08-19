import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="min-h-screen bg-regal-offwhite">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center border-b border-regal-beige">
        <h1 className="text-2xl font-bold text-regal-burgundy">ContractIQ</h1>
        <Link
          to="/dashboard"
          className="px-4 py-2 bg-regal-gold text-regal-black rounded-lg shadow hover:bg-regal-burgundy hover:text-white transition"
        >
          Back
        </Link>
      </header>

      {/* Profile Section */}
      <main className="p-8 max-w-xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-regal-beige p-6">
          <h2 className="text-xl font-semibold text-regal-black mb-4">
            Profile
          </h2>
          <div className="space-y-3 text-regal-black">
            <p>
              <strong className="text-regal-burgundy">Name:</strong> Jane Doe
            </p>
            <p>
              <strong className="text-regal-burgundy">Email:</strong>{" "}
              jane@example.com
            </p>
            <p>
              <strong className="text-regal-burgundy">
                Contracts Uploaded:
              </strong>{" "}
              2
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
