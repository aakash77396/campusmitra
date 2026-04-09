import { useState } from "react";

export default function FeedbackSupportPage() {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedback((prevFeedback) => ({
      ...prevFeedback,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending feedback (replace with real backend logic)
    console.log("Feedback submitted:", feedback);
    setIsSubmitted(true);
    setFeedback({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4 md:p-8">
      {/* Header */}
      <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center text-white tracking-tight">
        <span className="text-purple-500">Feedback</span> & <span className="text-purple-500">Support</span>
      </h1>

      {/* Feedback Form */}
      {!isSubmitted ? (
        <div className="bg-gray-800 p-6 rounded-xl mb-6">
          <h2 className="text-xl text-white mb-4">We'd love to hear from you!</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={feedback.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
              required
            />
            <input
              type="email"
              name="email"
              value={feedback.email}
              onChange={handleInputChange}
              placeholder="Your Email"
              className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
              required
            />
            <textarea
              name="message"
              value={feedback.message}
              onChange={handleInputChange}
              placeholder="Your Message"
              className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
              rows="4"
              required
            />
            <button
              type="submit"
              className="bg-purple-500 text-white py-2 px-6 rounded-lg hover:bg-purple-600 transition-all duration-200 w-full"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-gray-800 p-6 rounded-xl mb-6">
          <h2 className="text-xl text-white mb-4">Thank you for your feedback!</h2>
          <p className="text-gray-300">We appreciate you taking the time to share your thoughts with us. Our team will get back to you shortly if necessary.</p>
        </div>
      )}

      {/* Support Section */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h2 className="text-xl text-white mb-4">Support</h2>
        <p className="text-gray-300 mb-4">
          If you need further assistance, feel free to reach out to our support team at:
        </p>
        <p className="text-purple-400 mb-2">📧 Email: support@campusmitra.com</p>
        <p className="text-purple-400">📞 Phone: +1 (123) 456-7890</p>
      </div>
    </div>
  );
}
