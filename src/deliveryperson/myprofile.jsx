import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./DeliveryPersonProfile.module.css";
import { useNavigate } from "react-router-dom";

const DeliveryPersonProfile = () => {
  const navigate = useNavigate();
  const deliveryPersonId = sessionStorage.getItem("deliveryPersonId");

  const [person, setPerson] = useState(null);
  const [formData, setFormData] = useState({});
  const [location, setLocation] = useState({ lat: "", lon: "" });

  const [currentPasswordInput, setCurrentPasswordInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordField, setShowPasswordField] = useState(false);

  useEffect(() => {
    if (!deliveryPersonId) {
      alert("Please login first.");
      navigate("/delivery/login");
      return;
    }

    axios
      .get(`http://localhost:5000/delivery-person-details?deliveryPersonId=${deliveryPersonId}`)
      .then((res) => {
        setPerson(res.data);
        setFormData(res.data);
      })
      .catch((err) => console.error(err));

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude.toFixed(6),
          lon: position.coords.longitude.toFixed(6),
        });
      });
    }
  }, [deliveryPersonId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, photo: file }));
  };

  const handlePasswordCheck = () => {
    if (currentPasswordInput !== person.password) {
      alert("Current password is incorrect!");
      return;
    }
    setShowPasswordField(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updateData = new FormData();

    if (showPasswordField && newPassword) {
      updateData.append("password", newPassword);
    }

    if (formData.photo && typeof formData.photo !== "string") {
      updateData.append("photo", formData.photo);
    }

    try {
      await axios.put(
        `http://localhost:5000/delivery-person-update?deliveryPersonId=${deliveryPersonId}`,
        updateData
      );
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    }
  };

  const openPopup = (imageUrl) => {
    const popup = window.open("", "Image Viewer", "width=600,height=400");
    popup.document.write(`<img src="${imageUrl}" alt="preview" style="width:100%">`);
  };

  if (!person) return <p>Loading profile...</p>;

  return (
    <div className={styles.profileContainer}>
      <h2>Delivery Person Profile</h2>
      <form onSubmit={handleSubmit} className={styles.profileForm}>
        <label>Name</label>
        <input type="text" value={person.name} disabled />

        <label>Email</label>
        <input type="email" value={person.email} disabled />

        <label>Proof</label>
        <button
          type="button"
          onClick={() => openPopup(`http://localhost:5000/uploads/${person.a_proof}`)}
        >
          View Proof
        </button>

        <label>Current Location</label>
        <input type="text" value={`${location.lat}, ${location.lon}`} disabled />

        <label>Photo</label>
        <button
          type="button"
          onClick={() => openPopup(`http://localhost:5000/uploads/${person.photo}`)}
        >
          View Current Photo
        </button>
        <input type="file" onChange={handlePhotoChange} />

        {/* Password Change Section */}
        <label>Confirm Current Password to Change</label>
        <input
          type="password"
          value={currentPasswordInput}
          onChange={(e) => setCurrentPasswordInput(e.target.value)}
        />
        <button type="button" onClick={handlePasswordCheck}>
          Confirm Password
        </button>

        {showPasswordField && (
          <>
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </>
        )}

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default DeliveryPersonProfile;
