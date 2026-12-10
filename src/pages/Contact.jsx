import React, { useState } from "react";
import { MdOutlineMarkEmailUnread} from "react-icons/md";
import { GrLocationPin } from "react-icons/gr";
import { MdOutlineWork } from "react-icons/md";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">

        
        <div className="text-center mb-14">
          <p className="text-blue-400 font-medium mb-3">
            GET IN TOUCH
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Contact Me
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project or an opportunity? Feel free to send me
            a message. I'd love to hear from you.
          </p>
        </div>

       
        <div className="grid md:grid-cols-2 gap-10">

          
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Let's Talk
            </h2>

            <p className="text-gray-400 leading-7 mb-8">
              I'm always open to discussing new projects, creative
              ideas, or opportunities to be part of your team.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="text-2xl"><MdOutlineMarkEmailUnread /></div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="font-medium">
                    barshamistri09@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-2xl"><GrLocationPin /></div>
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="font-medium">
                    Kathmandu , Koteswor
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-2xl"><MdOutlineWork /></div>
                <div>
                  <p className="text-gray-500 text-sm">Available For</p>
                  <p className="font-medium">
                    Freelance & Opportunities
                  </p>
                </div>
              </div>

            </div>
          </div>

          
          <form
            onSubmit={handleSubmit}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-8"
          >

            <div className="grid md:grid-cols-2 gap-5">

              
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-gray-800 border border-gray-700
                  rounded-lg px-4 py-3 outline-none
                  focus:border-blue-500"
                />
              </div>

              
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-gray-800 border border-gray-700
                  rounded-lg px-4 py-3 outline-none
                  focus:border-blue-500"
                />
              </div>

            </div>

            
            <div className="mt-5">
              <label className="block text-sm text-gray-400 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full bg-gray-800 border border-gray-700
                rounded-lg px-4 py-3 outline-none
                focus:border-blue-500"
              />
            </div>

           
            <div className="mt-5">
              <label className="block text-sm text-gray-400 mb-2">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="6"
                required
                className="w-full bg-gray-800 border border-gray-700
                rounded-lg px-4 py-3 outline-none resize-none
                focus:border-blue-500"
              ></textarea>
            </div>

            
            <button
              type="submit"
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700
              py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;