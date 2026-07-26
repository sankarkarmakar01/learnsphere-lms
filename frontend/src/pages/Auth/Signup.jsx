import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { RiAccountCircleFill } from "react-icons/ri";
import { MdOutlineSchool } from "react-icons/md";
import { FiUser, FiMail, FiLock, FiAlertCircle } from "react-icons/fi";
import { toast } from "react-toastify";
import SignupImage from "../../assets/images/signup_img.jpg";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeField, setActiveField] = useState(null);

  const handleFocus = (fieldName) => {
    setActiveField(fieldName);
  };

  const handleBlur = () => {
    setActiveField(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Email is invalid";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!role) {
      newErrors.role = "Please select a role";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        await signup(username, email, password, role);
        toast.success("User Added Successfully!");
        navigate("/");
      } catch (err) {
        setError(err);
        toast.error("Data Not Submitted....");
      }
    }
  };

  const getIconColor = (fieldName) => {
    if (errors[fieldName]) return "text-red-400";
    if (activeField === fieldName) return "text-purple-400";
    return "text-gray-400";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="bg-gray-800/80 backdrop-blur-lg shadow-2xl shadow-purple-500/20 rounded-2xl overflow-hidden w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 border border-purple-500/30 relative">
        {/* Glowing dots */}
        <div className="absolute -top-5 -left-5 w-10 h-10 bg-purple-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[4000ms]"></div>
        <div className="absolute -bottom-5 -right-5 w-10 h-10 bg-cyan-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[5000ms] animate-delay-1000"></div>
        <div className="absolute top-1/3 -right-5 w-8 h-8 bg-blue-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[6000ms] animate-delay-1500"></div>

        {/* Image Section */}
        <div className="hidden md:block relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 to-transparent z-10"></div>
          <img
            src={SignupImage}
            alt="Signup Illustration"
            className="w-full h-full object-cover transform transition-all duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10 transition-all duration-300 group-hover:-translate-y-2">
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-white bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
              Join Securely
            </h3>
            <p className="text-sm text-purple-200 mt-1 transition-all duration-300 group-hover:scale-105">
              Create your account with top-tier security
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="p-8 md:p-10 relative z-10">
          <div className="text-center mb-8">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 shadow-lg shadow-purple-500/30 hover:rotate-180 transition-transform duration-1000">
              <RiAccountCircleFill className="h-8 w-8 text-white animate-pulse animate-infinite animate-duration-[2000ms]" />
            </div>
            <h2 className="mt-4 text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Create Your Account
            </h2>
            <p className="text-sm text-purple-300 mt-1">
              Join our community and start your journey
            </p>
          </div>

          {error && (
            <div className="mb-6 flex items-center justify-center space-x-2 text-red-400 animate-fade-up">
              <FiAlertCircle className="text-xl" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div>
              <div className="relative">
                <span
                  className={`absolute left-3 top-3 text-xl ${getIconColor(
                    "username"
                  )} transition-transform duration-300 ${
                    activeField === "username" ? "scale-110" : "scale-100"
                  }`}
                >
                  {activeField === "username" ? <FaUser /> : <FiUser />}
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => handleFocus("username")}
                  onBlur={handleBlur}
                  placeholder="john_doe"
                  className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-purple-500/30 rounded-xl text-purple-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                />
                {errors.username && (
                  <p className="text-red-400 text-xs mt-1 flex items-center">
                    <FiAlertCircle className="mr-1" />
                    {errors.username}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="relative">
                <span
                  className={`absolute left-3 top-3 text-xl ${getIconColor(
                    "email"
                  )} transition-transform duration-300 ${
                    activeField === "email" ? "scale-110" : "scale-100"
                  }`}
                >
                  {activeField === "email" ? <FaEnvelope /> : <FiMail />}
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => handleFocus("email")}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-purple-500/30 rounded-xl text-purple-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1 flex items-center">
                    <FiAlertCircle className="mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="relative">
                <span
                  className={`absolute left-3 top-3 text-xl ${getIconColor(
                    "password"
                  )} transition-transform duration-300 ${
                    activeField === "password" ? "scale-110" : "scale-100"
                  }`}
                >
                  {activeField === "password" ? <FaLock /> : <FiLock />}
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => handleFocus("password")}
                  onBlur={handleBlur}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-purple-500/30 rounded-xl text-purple-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                />
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1 flex items-center">
                    <FiAlertCircle className="mr-1" />
                    {errors.password}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="relative">
                <span
                  className={`absolute left-3 top-3 text-xl ${getIconColor(
                    "role"
                  )} transition-transform duration-300 ${
                    activeField === "role" ? "scale-110" : "scale-100"
                  }`}
                >
                  <MdOutlineSchool />
                </span>
                <select
                  id="role"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  onFocus={() => handleFocus("role")}
                  onBlur={handleBlur}
                  className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-purple-500/30 rounded-xl text-purple-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                >
                  <option value="">-- Select Role --</option>
                  {/* <option value="admin">Admin</option> */}
                  <option value="instructor">Instructor</option>
                  <option value="student">Student</option>
                </select>
                {errors.role && (
                  <p className="text-red-400 text-xs mt-1 flex items-center">
                    <FiAlertCircle className="mr-1" />
                    {errors.role}
                  </p>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center py-3 px-6 text-white font-bold rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all duration-300 hover:scale-[1.02] group"
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                    Creating Account...
                  </span>
                ) : (
                  <>
                    <FaSignInAlt className="mr-2 group-hover:animate-bounce" />
                    Sign Up
                  </>
                )}
              </button>
            </div>

            <p className="text-center text-sm text-purple-300 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors duration-300"
              >
                Log In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
