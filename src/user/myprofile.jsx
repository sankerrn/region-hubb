import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiCheck, FiX, FiUpload, FiUser, FiMapPin, FiLock, FiMail, FiPhone } from "react-icons/fi";
import styles from "./MyProfile.module.css";

const MyProfile = () => {
  const userId = sessionStorage.getItem("userId");
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState({
    name: false,
    email: false,
    phone: false
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState("");
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [editingAddressContent, setEditingAddressContent] = useState("");
  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: ""
  });
  const [messages, setMessages] = useState({
    password: "",
    profile: "",
    address: ""
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [userRes, addressRes] = await Promise.all([
          axios.get(`http://localhost:5000/user/${userId}`),
          axios.get(`http://localhost:5000/user/${userId}/addresses`)
        ]);

        setUser(userRes.data);
        setAddresses(addressRes.data);
        setFormData({
          name: userRes.data.user_name || "",
          email: userRes.data.user_email || "",
          phone: userRes.data.user_phone || ""
        });
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  const handleProfileUpdate = async (field) => {
    try {
      const res = await axios.put(`http://localhost:5000/user/${userId}/${field}`, {
        [field]: formData[field]
      });
      setUser(res.data.user);
      setEditMode({ ...editMode, [field]: false });
      setMessages({ ...messages, profile: "Profile updated successfully!" });
      setTimeout(() => setMessages({ ...messages, profile: "" }), 3000);
    } catch (err) {
      console.error(`Error updating ${field}:`, err);
      setMessages({ ...messages, profile: `Error updating ${field}` });
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("user_photo", file);

    try {
      const res = await axios.put(
        `http://localhost:5000/user/${userId}/photo`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percent);
          }
        }
      );
      setUser(res.data.user);
    } catch (err) {
      console.error("Error uploading photo:", err);
    } finally {
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  const handleDeletePhoto = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/user/${userId}/photo/delete`);
      setUser(res.data.user);
    } catch (err) {
      console.error("Error deleting photo:", err);
    }
  };

  const handleAddAddress = async () => {
    if (!newAddress.trim()) return;
    try {
      const res = await axios.post("http://localhost:5000/address", {
        user_id: userId,
        content: newAddress
      });
      setAddresses([...addresses, res.data]);
      setNewAddress("");
      setMessages({ ...messages, address: "Address added successfully!" });
      setTimeout(() => setMessages({ ...messages, address: "" }), 3000);
    } catch (err) {
      console.error("Error adding address:", err);
      setMessages({ ...messages, address: "Error adding address" });
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/address/${id}`);
      setAddresses(addresses.filter(addr => addr._id !== id));
      setMessages({ ...messages, address: "Address deleted successfully!" });
      setTimeout(() => setMessages({ ...messages, address: "" }), 3000);
    } catch (err) {
      console.error("Error deleting address:", err);
      setMessages({ ...messages, address: "Error deleting address" });
    }
  };

  const handleSaveAddress = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/address/${id}`, {
        content: editingAddressContent
      });
      setAddresses(addresses.map(addr => 
        addr._id === id ? res.data : addr
      ));
      setEditingAddressId(null);
      setMessages({ ...messages, address: "Address updated successfully!" });
      setTimeout(() => setMessages({ ...messages, address: "" }), 3000);
    } catch (err) {
      console.error("Error updating address:", err);
      setMessages({ ...messages, address: "Error updating address" });
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.new !== passwordData.confirm) {
      setMessages({ ...messages, password: "New passwords don't match" });
      return;
    }

    try {
      const res = await axios.put(`http://localhost:5000/user/${userId}/change-password`, {
        currentPassword: passwordData.current,
        newPassword: passwordData.new
      });

      if (res.data.success) {
        setMessages({ ...messages, password: "Password changed successfully!" });
        setPasswordData({ current: "", new: "", confirm: "" });
      } else {
        setMessages({ ...messages, password: res.data.message || "Password change failed" });
      }
    } catch (err) {
      console.error("Error changing password:", err);
      setMessages({ ...messages, password: "Error changing password" });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="mt-2 text-gray-600">Manage your personal information and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Profile Photo */}
              <div className="flex-shrink-0 relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md">
                  {user?.user_photo ? (
                    <img
                      src={`http://localhost:5000/uploads/${user.user_photo}`}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500">
                      <FiUser size={48} />
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-50">
                  <label className="cursor-pointer text-white">
                    <FiUpload size={24} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {uploadProgress > 0 && (
                  <div className="absolute -bottom-2 left-0 right-0 bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                )}
                {user?.user_photo && (
                  <button
                    onClick={handleDeletePhoto}
                    className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600 transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 space-y-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-500">Full Name</label>
                  {editMode.name ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => handleProfileUpdate("name")}
                        className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <FiCheck size={18} />
                      </button>
                      <button
                        onClick={() => setEditMode({...editMode, name: false})}
                        className="border border-gray-300 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FiX size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-medium">{user?.user_name}</p>
                      <button
                        onClick={() => setEditMode({...editMode, name: true})}
                        className="text-blue-500 hover:text-blue-700 transition-colors"
                      >
                        <FiEdit size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  {editMode.email ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => handleProfileUpdate("email")}
                        className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <FiCheck size={18} />
                      </button>
                      <button
                        onClick={() => setEditMode({...editMode, email: false})}
                        className="border border-gray-300 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FiX size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FiMail className="text-gray-400" />
                        <p className="text-gray-700">{user?.user_email}</p>
                      </div>
                      <button
                        onClick={() => setEditMode({...editMode, email: true})}
                        className="text-blue-500 hover:text-blue-700 transition-colors"
                      >
                        <FiEdit size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  {editMode.phone ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => handleProfileUpdate("phone")}
                        className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <FiCheck size={18} />
                      </button>
                      <button
                        onClick={() => setEditMode({...editMode, phone: false})}
                        className="border border-gray-300 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FiX size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FiPhone className="text-gray-400" />
                        <p className="text-gray-700">{user?.user_phone || "Not provided"}</p>
                      </div>
                      <button
                        onClick={() => setEditMode({...editMode, phone: true})}
                        className="text-blue-500 hover:text-blue-700 transition-colors"
                      >
                        <FiEdit size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {messages.profile && (
              <div className={`mt-4 p-3 rounded-lg ${messages.profile.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {messages.profile}
              </div>
            )}
          </div>
        </div>

        {/* Address Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FiMapPin className="text-blue-500" />
                <span>My Addresses</span>
              </h2>
            </div>

            <div className="space-y-4">
              {addresses.length > 0 ? (
                addresses.map((address) => (
                  <div key={address._id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    {editingAddressId === address._id ? (
                      <div className="space-y-3">
                        <textarea
                          value={editingAddressContent}
                          onChange={(e) => setEditingAddressContent(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveAddress(address._id)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-1"
                          >
                            <FiCheck size={16} /> Save
                          </button>
                          <button
                            onClick={() => {
                              setEditingAddressId(null);
                              setEditingAddressContent("");
                            }}
                            className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-1"
                          >
                            <FiX size={16} /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-between items-start">
                        <p className="text-gray-700 whitespace-pre-line">{address.content}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingAddressId(address._id);
                              setEditingAddressContent(address.content);
                            }}
                            className="text-blue-500 hover:text-blue-700 transition-colors p-1"
                          >
                            <FiEdit size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteAddress(address._id)}
                            className="text-red-500 hover:text-red-700 transition-colors p-1"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No addresses saved yet</p>
              )}

              <div className="border border-dashed border-gray-300 rounded-lg p-4">
                <h3 className="font-medium mb-3 text-gray-700">Add New Address</h3>
                <textarea
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter full address including street, city, state, and postal code"
                  rows={3}
                />
                <button
                  onClick={handleAddAddress}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full sm:w-auto"
                  disabled={!newAddress.trim()}
                >
                  Save Address
                </button>
              </div>
            </div>

            {messages.address && (
              <div className={`mt-4 p-3 rounded-lg ${messages.address.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {messages.address}
              </div>
            )}
          </div>
        </div>

        {/* Password Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FiLock className="text-blue-500" />
                <span>Change Password</span>
              </h2>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Current Password</label>
                <input
                  type="password"
                  value={passwordData.current}
                  onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">New Password</label>
                <input
                  type="password"
                  value={passwordData.new}
                  onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirm}
                  onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {messages.password && (
                <div className={`p-3 rounded-lg ${messages.password.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {messages.password}
                </div>
              )}

              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full sm:w-auto"
                disabled={!passwordData.current || !passwordData.new || !passwordData.confirm}
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;