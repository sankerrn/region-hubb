import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MyProfile() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_password: '',
    user_photo: '',
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/user/profile/:id');
        setUser(response.data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleEdit = () => {
    setEditMode(true);
    setFormData({
      user_name: user.user_name,
      user_email: user.user_email,
      user_password: user.user_password,
      user_photo: user.user_photo,
    });
  };

  const handleSave = async () => {
    try {
      const response = await axios.put(`/user/profile/${user._id}`, formData);
      setUser(response.data);
      setEditMode(false);
    } catch (error) {
      setError(error.message);
    }
  };

  const handlePhotoChange = (event) => {
    setFormData({ ...formData, user_photo: event.target.files[0] });
  };

  const handleInputChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>My Profile</h1>
      <img src={`/uploads/${user.user_photo}`} alt="Profile Picture" />
      {editMode ? (
        <form>
          <input
            type="text"
            name="user_name"
            value={formData.user_name}
            onChange={handleInputChange}
          />
          <input
            type="email"
            name="user_email"
            value={formData.user_email}
            onChange={handleInputChange}
          />
          <input
            type="password"
            name="user_password"
            value={formData.user_password}
            onChange={handleInputChange}
          />
          <input
            type="file"
            name="user_photo"
            onChange={handlePhotoChange}
          />
          <button type="button" onClick={handleSave}>
            Save Changes
          </button>
        </form>
      ) : (
        <div>
          <p>User Name: {user.user_name}</p>
          <p>User Email: {user.user_email}</p>
          <button type="button" onClick={handleEdit}>
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
}

export default MyProfile;