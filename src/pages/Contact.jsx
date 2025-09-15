import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";

function Contact() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || comment.trim() === "") return;

    setComments([...comments, { id: Date.now(), name, text: comment }]);
    setName("");
    setComment("");
  };







    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit2 = (e) => {
    e.preventDefault();
    // Xogta ku keydi localStorage ama state global
    localStorage.setItem("customerData", JSON.stringify(formData));
    navigate("/contact"); 
  };

  return (<>

    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
        
        {/* LEFT SIDE - Image and Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://i.pinimg.com/1200x/05/d1/b3/05d1b323eb3133ddf49e45ca19579821.jpg" 
            alt="Center"
            className="w-full h-56 object-cover"
          />
          <div className="p-6 space-y-4">
            <h3 className=" font-bold text-5xl">Visit Our Center</h3>

            {/* Address */}
            <div className="flex items-center space-x-4">
              <div className="bg-red-100 p-3 rounded-full">
                <FiMapPin className="text-red-500 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-2xl">Address</p>
                <p className="text-gray-600">Hodan, Taleex</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-3 rounded-full">
                <FiPhone className="text-green-500 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-2xl">Phone</p>
                <p className="text-gray-600">123-KIDS</p>
                <p className="text-gray-600">123-5437</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <FiMail className="text-blue-500 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-2xl">Email</p>
                <p className="text-gray-600">Horyaal123@gmail.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-center space-x-4">
              <div className="bg-yellow-100 p-3 rounded-full">
                <FiClock className="text-yellow-500 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-2xl">Hours</p>
                <p className="text-gray-600">24/7</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE - Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white p-8 rounded-2xl shadow-lg flex flex-col justify-center"
        >
         <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4"> <motion.form onSubmit={handleSubmit2} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md" > <h2 className="text-2xl font-bold mb-4 text-center">Get In Touch</h2> <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} className="w-full mb-3 p-2 border rounded" required /> <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full mb-3 p-2 border rounded" required /> <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} className="w-full mb-3 p-2 border rounded" required /> <button type="submit" className="w-full bg-gradient-to-r from-pink-500 to-green-400 text-white py-2 rounded hover:opacity-90 transition" > Submit </button> </motion.form> </div> 
        </motion.form>
      </div>
    </div>
    
    









    
    
       <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Contact Us</h1>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-4 z-0 static left-0">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        <textarea
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-purple-500 text-white font-medium rounded-lg hover:bg-purple-600 transition-all duration-300 shadow-md"
        >
          Submit
        </button>
      </form>

      {/* Comments Section */}
      <h2 className="text-3xl font-semibold mb-4 text-gray-800">Recent Reviews</h2>
      <div className="space-y-4">
        <AnimatePresence>
          {comments.map((c) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -200 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 200 }}
              transition={{ duration: 0.5 }}
              className="p-4 border border-gray-200 rounded-xl bg-gray-50 shadow hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="font-bold text-purple-600 text-lg">{c.name}</h3>
              <p className="text-gray-700 mt-1">{c.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  </>);
}

export default Contact;
