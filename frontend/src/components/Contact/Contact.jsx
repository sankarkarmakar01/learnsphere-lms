import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Footer from "../Footer";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import { FaYoutube } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [imageHover, setImageHover] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    emailjs
      .sendForm("service_x3bfkvw", "template_i98we18", form.current, {
        publicKey: "zaDB-jSsetCauoOzD",
      })
      .then(
        () => {
          setIsSubmitting(false);
          setSubmitSuccess(true);
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            message: "",
          });
          setTimeout(() => setSubmitSuccess(false), 3000);
        },
        (error) => {
          console.log("FAILED...", error.text);
          setIsSubmitting(false);
        }
      );
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FF] to-[#E8F4FF] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F327D] to-[#00CBB8] mb-4">
              Connect With Us
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Have questions or want to collaborate? Reach out and we'll respond
              promptly.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:shadow-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Contact Info with Background */}
              <div
                className="bg-gradient-to-br from-[#2F327D]/90 to-[#00CBB8]/90 p-8 md:p-12 text-white relative overflow-hidden"
                onMouseEnter={() => setImageHover(true)}
                onMouseLeave={() => setImageHover(false)}
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom right, rgba(47, 50, 125, 0.9), rgba(0, 203, 184, 0.9)), url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div
                  className={`absolute inset-0 transition-all duration-700 ${
                    imageHover ? "opacity-70" : "opacity-90"
                  }`}
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom right, rgba(47, 50, 125, 0.9), rgba(0, 203, 184, 0.9))",
                  }}
                ></div>

                <div className="relative z-10">
                  <h2 className="text-3xl font-bold mb-6">
                    Contact Information
                  </h2>
                  <p className="text-white mb-8 text-lg">
                    Fill out the form or reach out to us through other channels
                    listed below
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start bg-white/20 p-4 rounded-xl hover:bg-white/30 transition-all duration-300 group">
                      <div className="flex-shrink-0 bg-[#00CBB8] p-3 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                        <FiPhone className="h-6 w-6 text-[#2F327D]" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold">Phone</h3>
                        <p className="text-white">+1 (555) 123-4567</p>
                      </div>
                    </div>

                    <div className="flex items-start bg-white/20 p-4 rounded-xl hover:bg-white/30 transition-all duration-300 group">
                      <div className="flex-shrink-0 bg-[#00CBB8] p-3 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                        <FiMail className="h-6 w-6 text-[#2F327D]" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold">Email</h3>
                        <p className="text-white">example@gmail.com</p>
                      </div>
                    </div>

                    <div className="flex items-start bg-white/20 p-4 rounded-xl hover:bg-white/30 transition-all duration-300 group">
                      <div className="flex-shrink-0 bg-[#00CBB8] p-3 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                        <FiMapPin className="h-6 w-6 text-[#2F327D]" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold">Address</h3>
                        <p className="text-white">
                          123 Education St, Tech City, TC 10001
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12">
                    <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                      {[
                        {
                          icon: <FiLinkedin />,
                          color: "bg-[#0077B5]",
                          link: "https://www.linkedin.com/in/sankar-karmakar-41360328a/",
                        },
                        {
                          icon: <FaYoutube />,
                          color: "bg-[#dc2743]",
                          link: "https://www.youtube.com/@codebysankar01",
                        },
                        {
                          icon: <FiFacebook />,
                          color: "bg-[#3b5998]",
                          link: "https://www.facebook.com/profile.php?id=61575847251276",
                        },
                        {
                          icon: <FiInstagram />,
                          color:
                            "bg-gradient-to-tr from-[#f09433] to-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]",
                          link: "https://www.instagram.com/code_by_sankar?igsh=MW1jZ3lnbm51aDBoeg==",
                        },
                      ].map((social, index) => (
                        <a
                          key={index}
                          href={social.link}
                          target="_blank"
                          className={`${social.color} hover:opacity-90 transition-all duration-300 p-3 rounded-full cursor-pointer transform hover:-translate-y-1 hover:scale-110 shadow-md text-white`}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Contact Form */}
              <div className="p-8 md:p-12">
                <form ref={form} onSubmit={sendEmail} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#00CBB8] transition-colors duration-300">
                        <FiUser />
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00CBB8] focus:border-transparent transition-all duration-300 group-hover:border-[#00CBB8]/50"
                        required
                      />
                    </div>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#00CBB8] transition-colors duration-300">
                        <FiUser />
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00CBB8] focus:border-transparent transition-all duration-300 group-hover:border-[#00CBB8]/50"
                        required
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#00CBB8] transition-colors duration-300">
                      <FiMail />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00CBB8] focus:border-transparent transition-all duration-300 group-hover:border-[#00CBB8]/50"
                      required
                    />
                  </div>

                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#00CBB8] transition-colors duration-300">
                      <FiPhone />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00CBB8] focus:border-transparent transition-all duration-300 group-hover:border-[#00CBB8]/50"
                    />
                  </div>

                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none text-gray-400 group-focus-within:text-[#00CBB8] transition-colors duration-300">
                      <FiMessageSquare />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows="5"
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00CBB8] focus:border-transparent transition-all duration-300 group-hover:border-[#00CBB8]/50"
                      required
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full flex justify-center items-center px-6 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl
                      ${
                        isSubmitting
                          ? "bg-[#00CBB8]/70"
                          : "bg-gradient-to-r from-[#2F327D] to-[#00CBB8] hover:from-[#2F327D]/90 hover:to-[#00CBB8]/90 transform hover:-translate-y-1"
                      }
                    `}
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend className="mr-2 animate-pulse" />
                          <span className="animate-pulse">Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  {submitSuccess && (
                    <div className="mt-4 p-4 bg-green-100 border border-green-200 text-green-700 rounded-lg animate-fade-in flex items-center">
                      <svg
                        className="w-5 h-5 mr-2 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      Thank you! Your message has been sent successfully.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
