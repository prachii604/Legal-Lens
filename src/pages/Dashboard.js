import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear any future auth state here if you add it later
    localStorage.removeItem("cq_user");
    navigate("/");
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    setTimeout(() => {
      setContracts([
        ...contracts,
        { name: file.name, date: new Date().toISOString().split("T")[0] },
      ]);
      setLoading(false);
    }, 2000); // simulate upload
  };

  return (
    <div className="min-h-screen bg-regal-offwhite px-6 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-regal-burgundy">ContractIQ</h1>
        <button
          onClick={handleLogout}
          className="px-5 py-2 bg-regal-gold text-regal-black rounded-xl shadow-md hover:bg-regal-burgundy hover:text-white transition"
        >
          Logout
        </button>
      </div>

      {/* Upload Section */}
      <motion.div
        className="bg-white shadow-lg rounded-2xl p-6 mb-8 border border-regal-beige"
        whileHover={{ scale: 1.01 }}
      >
        <h2 className="text-lg font-semibold text-regal-black mb-3">
          Upload Contract
        </h2>
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-regal-beige rounded-xl cursor-pointer hover:border-regal-gold hover:bg-regal-sage/10 transition">
          {loading ? (
            <Loader2 className="animate-spin w-6 h-6 text-regal-gold" />
          ) : (
            <>
              <Upload className="w-6 h-6 text-regal-burgundy mb-2" />
              <span className="text-regal-black">
                Click or drag file to upload
              </span>
            </>
          )}
          <input type="file" className="hidden" onChange={handleUpload} />
        </label>
      </motion.div>

      {/* Contracts List */}
      <div className="bg-white shadow-md rounded-2xl p-6 border border-regal-beige">
        <h2 className="text-lg font-semibold text-regal-black mb-4">
          Your Contracts
        </h2>
        {contracts.length === 0 ? (
          <p className="text-regal-black/60">No contracts uploaded yet.</p>
        ) : (
          <div className="space-y-3">
            {contracts.map((contract, idx) => (
              <motion.div
                key={idx}
                className="flex justify-between items-center p-3 bg-regal-offwhite rounded-xl hover:bg-regal-sage/20 transition"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-regal-burgundy" />
                  <span className="font-medium text-regal-black">
                    {contract.name}
                  </span>
                  <span className="text-sm text-regal-black/50">
                    ({contract.date})
                  </span>
                </div>
                <button className="px-3 py-1 bg-regal-gold text-regal-black text-sm rounded-lg hover:bg-regal-burgundy hover:text-white transition">
                  View / Download
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
