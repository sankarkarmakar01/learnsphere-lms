import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiServer,
  FiWifi,
  FiRefreshCw,
  FiClock,
  FiActivity,
} from "react-icons/fi";
import { FaNetworkWired } from "react-icons/fa";
import { GiNetworkBars } from "react-icons/gi";

// Fallback component if server is down

const ServerDownComponent = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4 animate-pulse animate-duration-[3000ms]">
    <div className="bg-gray-800/80 backdrop-blur-lg shadow-2xl shadow-purple-500/20 rounded-2xl p-8 max-w-md w-full text-center border border-purple-500/30 relative overflow-hidden transform transition-all duration-500 hover:scale-[1.02]">
      {/* Animated circuit board background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-purple-400 animate-circuit-line animate-infinite animate-duration-[8000ms]"></div>
        <div className="absolute top-1/4 left-0 w-full h-0.5 bg-blue-400 animate-circuit-line animate-infinite animate-duration-[10000ms] animate-delay-1000"></div>
        <div className="absolute top-2/4 left-0 w-full h-0.5 bg-cyan-400 animate-circuit-line animate-infinite animate-duration-[12000ms] animate-delay-2000"></div>
        <div className="absolute top-3/4 left-0 w-full h-0.5 bg-emerald-400 animate-circuit-line animate-infinite animate-duration-[9000ms] animate-delay-3000"></div>
      </div>

      {/* Glowing dots */}
      <div className="absolute -top-5 -left-5 w-10 h-10 bg-purple-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[4000ms]"></div>
      <div className="absolute -bottom-5 -right-5 w-10 h-10 bg-cyan-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[5000ms] animate-delay-1000"></div>
      <div className="absolute top-1/3 -right-5 w-8 h-8 bg-blue-500 rounded-full filter blur-xl opacity-70 animate-pulse animate-infinite animate-duration-[6000ms] animate-delay-1500"></div>

      <div className="relative z-10">
        <div className="flex justify-center mb-6">
          <div className="relative animate-bounce animate-infinite animate-duration-[3000ms]">
            <div className="absolute -inset-4 bg-purple-500/20 rounded-full opacity-80 animate-pulse animate-infinite"></div>
            <div className="relative bg-gradient-to-br from-purple-600 to-blue-500 p-5 rounded-full text-white text-3xl shadow-lg shadow-purple-500/50 hover:rotate-180 transition-transform duration-1000">
              <FiServer className="animate-pulse animate-infinite animate-duration-[2000ms]" />
            </div>
          </div>
        </div>

        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3 animate-pulse animate-infinite animate-duration-[2000ms]">
          CONNECTION LOST
        </h2>

        <div className="mb-6">
          <div className="inline-block px-4 py-2 bg-gray-700/50 rounded-full border border-purple-500/30 mb-4 animate-fade-in">
            <span className="flex items-center text-purple-300 text-sm font-mono">
              <span className="flex h-3 w-3 relative mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              ERROR CODE: 503
            </span>
          </div>
        </div>

        <div className="flex flex-col space-y-4 mb-6">
          <div className="flex items-center justify-center space-x-3 text-purple-300 animate-fade-up animate-once animate-duration-1000">
            <div className="p-2 bg-purple-900/50 rounded-lg border border-purple-500/20">
              <FiServer className="text-xl animate-pulse animate-infinite animate-duration-[1500ms]" />
            </div>
            <span className="font-medium text-left flex-1">
              Backend server is not responding
            </span>
          </div>

          <div className="flex items-center justify-center space-x-3 text-cyan-300 animate-fade-up animate-once animate-duration-1000 animate-delay-200">
            <div className="p-2 bg-cyan-900/50 rounded-lg border border-cyan-500/20">
              <FiWifi className="text-xl animate-pulse animate-infinite animate-duration-[2000ms]" />
            </div>
            <span className="font-medium text-left flex-1">
              Network connectivity issues detected
            </span>
          </div>

          <div className="flex items-center justify-center space-x-3 text-blue-300 animate-fade-up animate-once animate-duration-1000 animate-delay-400">
            <div className="p-2 bg-blue-900/50 rounded-lg border border-blue-500/20">
              <FiClock className="text-xl animate-spin animate-infinite animate-duration-[3000ms]" />
            </div>
            <span className="font-medium text-left flex-1">
              Attempting to reconnect...
            </span>
          </div>
        </div>

        <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden mb-6">
          <div className="absolute h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-progress animate-infinite animate-duration-[2000ms] w-full"></div>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 flex items-center justify-center space-x-2 mx-auto group"
        >
          <FiRefreshCw className="group-hover:animate-spin" />
          <span>REINITIALIZE CONNECTION</span>
        </button>

        <div className="mt-6 text-xs text-gray-400 animate-fade-in animate-once animate-duration-1000 animate-delay-500">
          <p>Last attempted: {new Date().toLocaleTimeString()}</p>
          <p className="mt-1">If this persists, contact network admin</p>
        </div>
      </div>
    </div>
  </div>
);

// Wrapper to check server health and conditionally render children
const AppWrapper = ({ children }) => {
  const [isServerUp, setIsServerUp] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const checkServerHealth = async () => {
    try {
      const res = await axios.get(window.BACKEND_URL + "/api/health");
      if (res.status === 200) {
        setIsServerUp(true);
      } else {
        setIsServerUp(false);
      }
    } catch (error) {
      console.error("Server Health Check Failed:", error.message);
      setIsServerUp(false);
    }
  };

  useEffect(() => {
    checkServerHealth();
  }, [retryCount]);

  const handleRetry = () => {
    setIsServerUp(null);
    setRetryCount((prev) => prev + 1);
  };

  if (isServerUp === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
        <div className="bg-gray-800/80 backdrop-blur-lg shadow-2xl shadow-purple-500/20 rounded-2xl p-8 max-w-md w-full text-center border border-purple-500/30 relative overflow-hidden">
          {/* Circuit board background animation */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-purple-400 animate-circuit-line animate-infinite animate-duration-[8000ms]"></div>
            <div className="absolute top-1/4 left-0 w-full h-0.5 bg-blue-400 animate-circuit-line animate-infinite animate-duration-[10000ms] animate-delay-1000"></div>
            <div className="absolute top-2/4 left-0 w-full h-0.5 bg-cyan-400 animate-circuit-line animate-infinite animate-duration-[12000ms] animate-delay-2000"></div>
            <div className="absolute top-3/4 left-0 w-full h-0.5 bg-emerald-400 animate-circuit-line animate-infinite animate-duration-[9000ms] animate-delay-3000"></div>
          </div>

          {/* Glowing connection nodes */}
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple-500 rounded-full filter blur-sm animate-pulse animate-infinite"></div>
          <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-blue-500 rounded-full filter blur-sm animate-pulse animate-infinite animate-delay-1000"></div>
          <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-cyan-500 rounded-full filter blur-sm animate-pulse animate-infinite animate-delay-1500"></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-emerald-500 rounded-full filter blur-sm animate-pulse animate-infinite animate-delay-2000"></div>

          <div className="relative z-10">
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Network rings animation */}
                <div className="relative w-40 h-40 flex items-center justify-center">
                  {/* Outer static ring */}
                  <div className="absolute w-full h-full rounded-full border-4 border-gray-700"></div>
                  {/* First animated ring */}
                  <div className="absolute w-full h-full rounded-full border-4 border-transparent border-t-purple-500 border-r-blue-500 animate-spin animate-infinite animate-duration-[3000ms]"></div>
                  {/* Second animated ring */}
                  <div className="absolute w-32 h-32 rounded-full border-4 border-transparent border-b-cyan-500 border-l-emerald-500 animate-spin animate-infinite animate-duration-[4000ms] animate-reverse"></div>
                  {/* Inner circle */}
                  <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center shadow-inner border border-gray-700">
                    <div className="bg-gradient-to-br from-purple-600 to-blue-500 p-4 rounded-full text-white text-2xl shadow-lg shadow-purple-500/30 animate-pulse animate-infinite animate-duration-[2000ms]">
                      <GiNetworkBars />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6 animate-pulse animate-infinite animate-duration-[3000ms]">
              ESTABLISHING CONNECTION
            </h2>

            <div className="mb-8">
              {/* Connection steps */}
              <div className="flex justify-center space-x-8 mb-6">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex flex-col items-center">
                    <div className="relative w-14 h-14 flex items-center justify-center mb-2">
                      {/* Background circle */}
                      <div
                        className={`absolute inset-0 rounded-full ${
                          item <= (retryCount % 3) + 1
                            ? "bg-purple-900/30"
                            : "bg-gray-700/50"
                        } transition-all duration-1000`}
                      ></div>
                      {/* Border circle */}
                      <div
                        className={`absolute inset-0 rounded-full border-2 ${
                          item <= (retryCount % 3) + 1
                            ? "border-purple-500"
                            : "border-gray-600"
                        } transition-all duration-1000`}
                      ></div>
                      {/* Icon */}
                      <div
                        className={`text-xl ${
                          item <= (retryCount % 3) + 1
                            ? "text-purple-300"
                            : "text-gray-500"
                        } transition-all duration-700`}
                      >
                        {item === 1 && <FaNetworkWired />}
                        {item === 2 && <FiServer />}
                        {item === 3 && <FiWifi />}
                      </div>
                      {/* Status indicator */}
                      {item <= (retryCount % 3) + 1 && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full text-white flex items-center justify-center text-xs shadow-sm animate-pop-in">
                          ✓
                        </div>
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        item <= (retryCount % 3) + 1
                          ? "text-purple-300"
                          : "text-gray-500"
                      } transition-opacity duration-700`}
                    >
                      {item === 1 && "NETWORK"}
                      {item === 2 && "SERVER"}
                      {item === 3 && "API"}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Status text */}
              <div className="space-y-2">
                <p className="text-purple-200 text-sm flex items-center justify-center space-x-2">
                  <FiActivity className="text-blue-400 animate-pulse animate-infinite" />
                  <span>Establishing secure connection...</span>
                </p>
                <p className="text-xs text-gray-400">
                  Performing comprehensive system checks...
                </p>
                <div className="w-full bg-gray-700 rounded-full h-1.5 mt-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full animate-progress animate-infinite animate-duration-[2000ms]"
                    style={{ width: `${(retryCount % 5) * 20 + 20}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <button
              onClick={handleRetry}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 flex items-center justify-center space-x-2 mx-auto mt-4"
            >
              <FiRefreshCw className="group-hover:animate-spin" />
              <span>RECONNECT</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isServerUp) {
    return <ServerDownComponent />;
  }
  return <>{children}</>;
};

export default AppWrapper;
