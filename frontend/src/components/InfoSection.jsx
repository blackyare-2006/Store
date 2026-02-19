import { FaFacebookF, FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

const contacts = [
  {
    id: 1,
    title: "Email",
    info: "hello@ifiyemall.com",
    description: "For general inquiries and support",
    icon: <FaEnvelope className="text-3xl text-indigo-700" />,
    bg: "bg-indigo-500",
  },
  {
    id: 2,
    title: "Facebook",
    info: "facebook.com/ifiye.mall",
    description: "Follow us for updates & promotions",
    icon: <FaFacebookF className="text-3xl text-blue-700" />,
    bg: "bg-blue-600",
  },
  {
    id: 3,
    title: "Instagram",
    info: "@ifiye.mall",
    description: "Share your reading moments with us",
    icon: <FaInstagram className="text-3xl text-purple-700" />,
    bg: "bg-pink-500",
  },
  {
    id: 4,
    title: "WhatsApp",
    info: "+252 61 234 5678",
    description: "Chat with us for fast support",
    icon: <FaWhatsapp className="text-3xl text-green-700" />,
    bg: "bg-green-500",
  },
];

export default function InfoSection() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message submitted: ${message}`);
    setMessage("");
  };

  return (
    <section className="py-20 px-4 lg:px-20 bg-gray-50">
      <h1 className="text-4xl lg:text-5xl font-bold text-cyan-700 text-center mb-12">
        Connect With Us
      </h1>

      {/* Social Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={`flex flex-col items-center text-center p-6 rounded-2xl shadow-xl ${contact.bg} hover:scale-105 transition-transform duration-300`}
          >
            <div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full bg-white">
              {contact.icon}
            </div>
            <h2 className="text-xl font-bold text-white mb-2">{contact.title}</h2>
            <p className="text-white font-semibold mb-2">{contact.info}</p>
            <p className="text-white text-sm">{contact.description}</p>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-700 mb-6 text-center">
          Report or Send a Message
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
          <input
            type="email"
            placeholder="Your email"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
          <textarea
            placeholder="Write your report or message here..."
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-cyan-600 text-white px-6 py-2 rounded-md hover:bg-cyan-700 transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
