import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FiTrash2,
  FiUser,
  FiMail,
  FiClock,
  FiRefreshCw,
  FiAlertCircle,
} from "react-icons/fi";
import { FaUserShield, FaUserTie } from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";
import { toast } from "react-toastify";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        window.BACKEND_URL + "/api/users/getallusers"
      );
      setUsers(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to fetch users. Please try again later.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleDeleteUser = async (userId) => {
    try {
      await axios.delete(
        `${window.BACKEND_URL}/api/users/deleteuser/${userId}`
      );
      setUsers(users.filter((user) => user._id !== userId));
      toast.success("User Deleted Successfully");
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Failed to delete user. Please try again.");
    }
  };

  const getRoleIcon = (role) => {
    switch (role.toLowerCase()) {
      case "admin":
        return <RiAdminFill className="inline mr-1.5 text-purple-600" />;
      case "instructor":
        return <FaUserTie className="inline mr-1.5 text-blue-600" />;
      case "user":
        return <FiUser className="inline mr-1.5 text-green-600" />;
      default:
        return <FaUserShield className="inline mr-1.5 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      {/* Refresh Button */}
      <div className="flex justify-end px-6 py-4">
        <button
          onClick={fetchUsers}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md shadow-sm hover:bg-indigo-700 transition-all duration-150"
        >
          <FiRefreshCw className="mr-2" />
          Refresh Users
        </button>
      </div>

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-indigo-600 to-blue-600">
          <div className="flex items-center space-x-4">
            <div className="p-2 rounded-full bg-white/10">
              <FiUser className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                User Management
              </h1>
              <p className="mt-1 text-sm text-indigo-100">
                Manage user accounts and permissions
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-6 my-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg flex items-center animate-pulse">
            <FiAlertCircle className="mr-2 text-lg" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {[
                  { name: "No.", icon: null },
                  { name: "ID", icon: <FiUser className="inline mr-1.5" /> },
                  { name: "Name", icon: <FiUser className="inline mr-1.5" /> },
                  {
                    name: "Role",
                    icon: <FaUserShield className="inline mr-1.5" />,
                  },
                  { name: "Email", icon: <FiMail className="inline mr-1.5" /> },
                  {
                    name: "Created",
                    icon: <FiClock className="inline mr-1.5" />,
                  },
                  {
                    name: "Updated",
                    icon: <FiRefreshCw className="inline mr-1.5" />,
                  },
                  { name: "Delete", icon: null },
                ].map((header, index) => (
                  <th
                    key={index}
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                  >
                    <div className="flex items-center">
                      {header.icon}
                      {header.name}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center">
                    <div className="flex justify-center items-center space-x-3">
                      <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-indigo-600"></div>
                      <span className="text-gray-500 text-sm">Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user, index) => (
                  <tr
                    key={user._id}
                    className="hover:bg-indigo-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-indigo-100 text-indigo-800 text-xs font-medium">
                        {index + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-mono">
                      {user._id.substring(0, 6)}...
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {user.username || user.name}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          user.role === "admin"
                            ? "bg-purple-100 text-purple-800"
                            : user.role === "instructor"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {getRoleIcon(user.role)}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <a
                        href={`mailto:${user.email}`}
                        className="flex items-center hover:text-indigo-600 transition-colors duration-150"
                      >
                        <FiMail className="mr-1.5 text-gray-500" />
                        {user.email}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <FiClock className="mr-1.5 text-gray-400" />
                        {formatDate(user.createdAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <FiRefreshCw className="mr-1.5 text-gray-400" />
                        {formatDate(user.updatedAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="inline-flex items-center px-3 py-1.5 bg-red-100 text-red-700 rounded-md text-sm font-medium hover:bg-red-200 transition-all duration-150"
                      >
                        <FiTrash2 className="mr-1.5" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <FiUser className="text-4xl text-gray-400 mb-3" />
                      <p className="text-base text-gray-600 mb-4">
                        {error ? "Error loading users." : "No users found."}
                      </p>
                      <button
                        onClick={() => window.location.reload()}
                        className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-md text-sm font-medium hover:bg-indigo-200 transition-colors duration-150"
                      >
                        <FiRefreshCw className="mr-2" />
                        Refresh
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
