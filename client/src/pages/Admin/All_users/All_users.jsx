import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { BsThreeDotsVertical, BsSearch, BsFilter, BsArrowUpShort, BsArrowDownShort } from "react-icons/bs";
import { FiUser, FiMail, FiShield, FiCheckCircle, FiXCircle, FiEdit, FiTrash2, FiRefreshCw } from "react-icons/fi";
const serverUrl = import.meta.env.VITE_BACKEND_URL;

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(6);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${serverUrl}/api/users/`, {
        headers: {
          "x-api-source": "campusmitra-client",  // Add the x-api-source header
          "Content-Type": "application/json",   // Optional, but safe to include
          // If you're using Authorization token, add it like this:
          // "Authorization": `Bearer ${token}`
        }
      });
      setUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };


  // Sorting function
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  // Filter users based on search query
  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  });

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOrder === "asc") {
      return a[sortBy].toLowerCase() > b[sortBy].toLowerCase() ? 1 : -1;
    } else {
      return a[sortBy].toLowerCase() < b[sortBy].toLowerCase() ? 1 : -1;
    }
  });

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  // User actions
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsActionMenuOpen(null);
    // Implement edit modal or navigation
    console.log("Edit user:", user);
  };

  const handleDeleteUser = (userId) => {
    setIsActionMenuOpen(null);
    // Implement delete confirmation
    console.log("Delete user:", userId);
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    setIsActionMenuOpen(null);
    try {
      // Implement status toggle API call
      console.log(`Toggle status for user ${userId} from ${currentStatus} to ${!currentStatus}`);

      // Update local state (simulating API response)
      setUsers(
        users.map((user) =>
          user._id === userId ? { ...user, isDisabled: !user.isDisabled } : user
        )
      );
    } catch (error) {
      console.error("Error toggling user status:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at center center, rgb(107, 33, 168), rgb(107, 33, 168) 3px, transparent 3px, transparent 100%)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                <span className="text-purple-400 font-medium">Admin Dashboard</span>
              </div>
              <h1 className="text-4xl font-bold">
                User <span className="text-purple-400">Management</span>
              </h1>
              <p className="text-gray-300 mt-2">
                Manage your platform users, set permissions, and monitor activity
              </p>
            </div>

            <motion.button
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 transform hover:-translate-y-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => console.log("Add new user")}
            >
              <span>Add New User</span>
              <FiUser />
            </motion.button>
          </div>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            {[
              { label: "Total Users", value: users.length, icon: FiUser, color: "bg-purple-500/20" },
              { label: "Active Users", value: users.filter(u => !u.isDisabled).length, icon: FiCheckCircle, color: "bg-green-500/20" },
              { label: "Disabled Users", value: users.filter(u => u.isDisabled).length, icon: FiXCircle, color: "bg-red-500/20" },
              { label: "Admin Users", value: users.filter(u => u.role === "admin").length, icon: FiShield, color: "bg-blue-500/20" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/70 backdrop-blur-md rounded-xl p-5 border border-purple-500/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="text-purple-400 text-xl" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <BsSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              className="bg-gray-800/70 w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-4 w-full sm:w-auto">
            <button
              className="flex items-center space-x-2 bg-gray-800/70 px-4 py-3 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all"
              onClick={() => console.log("Filter")}
            >
              <BsFilter className="text-gray-400" />
              <span>Filter</span>
            </button>
            <button
              className="flex items-center space-x-2 bg-gray-800/70 px-4 py-3 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all"
              onClick={fetchUsers}
            >
              <FiRefreshCw className="text-gray-400" />
              <span>Refresh</span>
            </button>
          </div>
        </motion.div>

        {/* Users Table */}
        <motion.div
          className="bg-gray-800/70 backdrop-blur-md rounded-xl border border-purple-500/10 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {loading ? (
            <div className="p-8 flex justify-center items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-800/90">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort("name")}
                    >
                      <div className="flex items-center space-x-1">
                        <span>Name</span>
                        {sortBy === "name" && (
                          sortOrder === "asc" ? <BsArrowUpShort className="text-purple-400" /> : <BsArrowDownShort className="text-purple-400" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort("email")}
                    >
                      <div className="flex items-center space-x-1">
                        <span>Email</span>
                        {sortBy === "email" && (
                          sortOrder === "asc" ? <BsArrowUpShort className="text-purple-400" /> : <BsArrowDownShort className="text-purple-400" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort("role")}
                    >
                      <div className="flex items-center space-x-1">
                        <span>Role</span>
                        {sortBy === "role" && (
                          sortOrder === "asc" ? <BsArrowUpShort className="text-purple-400" /> : <BsArrowDownShort className="text-purple-400" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-right text-xs font-medium text-gray-300 uppercase tracking-wider"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {currentUsers.length > 0 ? (
                    currentUsers.map((user) => (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="hover:bg-gray-700/30 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-purple-900/50 rounded-full flex items-center justify-center border border-purple-500/30">
                              <FiUser className="text-purple-400" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-white">{user.name}</div>
                              <div className="text-sm text-gray-400">ID: {user._id.substring(0, 8)}...</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <FiMail className="text-gray-400 mr-2" />
                            <div className="text-sm text-gray-300">{user.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${user.role === "admin"
                              ? "bg-purple-500/20 text-purple-400"
                              : user.role === "moderator"
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-green-500/20 text-green-400"
                            }`}>
                            {user.role === "admin" && <FiShield className="mr-1" />}
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${user.isDisabled
                              ? "bg-red-500/20 text-red-400"
                              : "bg-green-500/20 text-green-400"
                            }`}>
                            {user.isDisabled ? (
                              <>
                                <FiXCircle className="mr-1" />
                                Disabled
                              </>
                            ) : (
                              <>
                                <FiCheckCircle className="mr-1" />
                                Active
                              </>
                            )}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                          <motion.button
                            className="text-gray-300 hover:text-white p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/70"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsActionMenuOpen(isActionMenuOpen === user._id ? null : user._id)}
                          >
                            <BsThreeDotsVertical />
                          </motion.button>

                          {isActionMenuOpen === user._id && (
                            <div className="absolute right-0 z-10 mt-2 w-48 bg-gray-800 rounded-xl shadow-lg py-1 border border-purple-500/20">
                              <button
                                className="px-4 py-2 text-sm text-left w-full hover:bg-gray-700 flex items-center"
                                onClick={() => handleEditUser(user)}
                              >
                                <FiEdit className="mr-2" /> Edit User
                              </button>
                              <button
                                className={`px-4 py-2 text-sm text-left w-full hover:bg-gray-700 flex items-center ${user.isDisabled ? "text-green-400" : "text-red-400"
                                  }`}
                                onClick={() => handleToggleStatus(user._id, user.isDisabled)}
                              >
                                {user.isDisabled ? (
                                  <>
                                    <FiCheckCircle className="mr-2" /> Enable User
                                  </>
                                ) : (
                                  <>
                                    <FiXCircle className="mr-2" /> Disable User
                                  </>
                                )}
                              </button>
                              <button
                                className="px-4 py-2 text-sm text-left w-full hover:bg-gray-700 text-red-400 flex items-center"
                                onClick={() => handleDeleteUser(user._id)}
                              >
                                <FiTrash2 className="mr-2" /> Delete User
                              </button>
                            </div>
                          )}
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-10 text-center text-gray-300">
                        <div className="flex flex-col items-center justify-center">
                          <FiUser className="text-4xl text-gray-500 mb-2" />
                          <p>No users found</p>
                          {searchQuery && (
                            <button
                              className="mt-2 text-purple-400 hover:text-purple-300"
                              onClick={() => setSearchQuery("")}
                            >
                              Clear search
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {sortedUsers.length > 0 && (
            <div className="px-6 py-4 bg-gray-800/90 border-t border-gray-700 flex items-center justify-between">
              <div className="text-sm text-gray-400">
                Showing <span className="font-medium text-white">{indexOfFirstUser + 1}</span> to{" "}
                <span className="font-medium text-white">
                  {Math.min(indexOfLastUser, sortedUsers.length)}
                </span>{" "}
                of <span className="font-medium text-white">{sortedUsers.length}</span> users
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded-lg border ${currentPage === 1
                      ? "border-gray-700 text-gray-500 cursor-not-allowed"
                      : "border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                    }`}
                >
                  Previous
                </button>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  // Show 5 pages max with current page in the middle if possible
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else {
                    const leftOffset = Math.min(Math.max(currentPage - 3, 0), totalPages - 5);
                    pageNum = i + 1 + leftOffset;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${currentPage === pageNum
                          ? "bg-purple-600 text-white"
                          : "border border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded-lg border ${currentPage === totalPages
                      ? "border-gray-700 text-gray-500 cursor-not-allowed"
                      : "border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                    }`}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AllUsers;