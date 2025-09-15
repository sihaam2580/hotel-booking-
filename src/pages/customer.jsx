import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomerPage() {
  const [data, setData] = useState({});

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("customerData"));
    if (savedData) setData(savedData);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-4">Customer Info</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Message:</strong> {data.message}</p>
      </motion.div>
    </div>
  );
}
