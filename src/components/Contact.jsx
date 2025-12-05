import { useState } from "react";
import { FiSend, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const response = await fetch(
      "https://formsubmit.co/manimegalaisekar.sm%40gmail.com",
      {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      }
    );

    if (response.ok) {
      setSent(true);
      e.target.reset();
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
    
        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-xl border border-white/20">
          <h2 className="text-3xl font-bold mb-6">Send me a message</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

     
            <div className="text-left">
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full p-3 bg-white text-black border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              />
            </div>

            <div className="text-left">
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="manimegalaisekar.sm@gmail.com"
                className="w-full p-3 bg-white text-black border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              />
            </div>

           
            <div className="text-left">
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Tell me about your project or just say hello!"
                className="w-full p-3 bg-white text-black border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              ></textarea>
            </div>

           
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg
              bg-purple-600 hover:bg-purple-700 transition text-white font-semibold"
            >
              <FiSend /> Send Message
            </button>

            {sent && (
              <p className="text-center text-green-400 font-medium">
                Message sent!
              </p>
            )}
          </form>
        </div>

       
        <div className="flex flex-col justify-center space-y-8">
          <p className="text-lg leading-relaxed">
            I'm always excited to discuss new opportunities, collaborate on
            projects, or just have a chat about technology and innovation.
            <br />
            <br />
            Feel free to reach out!
          </p>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 flex items-center gap-4">
            <FiMail className="text-3xl text-purple-300" />
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p className="text-purple-200">manimegalaisekar.sm@gmail.com</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 flex items-center gap-4">
            <FaGithub className="text-3xl text-purple-300" />
            <div>
              <h3 className="text-lg font-semibold">GitHub</h3>
              <p className="text-purple-200">@manimegalai2003</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 flex items-center gap-4">
            <FaLinkedin className="text-3xl text-purple-300" />
            <div>
              <h3 className="text-lg font-semibold">LinkedIn</h3>
              <p className="text-purple-200">Manimegalai S</p>
            </div>
          </div>

          <p className="text-sm text-gray-300 pt-4">
            Located in Coimbatore, Tamil Nadu, India
          </p>
        </div>
      </div>
    </section>
  );
}
