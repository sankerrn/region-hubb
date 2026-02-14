import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // for logout navigation
import styles from './VendorProfile.module.css';

const VendorProfile = () => {
  const vendorId = sessionStorage.getItem("vendorId");
  const [vendor, setVendor] = useState(null);
  const [formData, setFormData] = useState({});
  const [originalPassword, setOriginalPassword] = useState('');
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [popupImage, setPopupImage] = useState(null);

  const navigate = useNavigate(); // 🔹 used to redirect on logout

  useEffect(() => {
    axios.get(`http://localhost:5000/vendor-details?vendorId=${vendorId}`)
      .then(res => {
        setVendor(res.data);
        setFormData(res.data);
      })
      .catch(err => console.error(err));
  }, [vendorId]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordCheck = () => {
    if (originalPassword === vendor.vendor_password) {
      setShowPasswordField(true);
    } else {
      alert("Original password doesn't match.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updateData = new FormData();
    updateData.append("vendor_address", formData.vendor_address);
    updateData.append("vendor_pincode", formData.vendor_pincode);
    updateData.append("vendor_lat", formData.vendor_lat);
    updateData.append("vendor_lon", formData.vendor_lon);

    if (formData.vendor_password) {
      updateData.append("vendor_password", formData.vendor_password);
    }

    if (formData.vendor_photo && typeof formData.vendor_photo !== "string") {
      updateData.append("vendor_photo", formData.vendor_photo);
    }

    try {
      await axios.put(`http://localhost:5000/vendor-update?vendorId=${vendorId}`, updateData);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    }
  };

  const handleImagePopup = (imagePath) => {
    setPopupImage(imagePath);
  };

  const closePopup = () => {
    setPopupImage(null);
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            vendor_lat: position.coords.latitude.toString(),
            vendor_lon: position.coords.longitude.toString(),
          }));
        },
        (error) => {
          alert("Failed to get location. Please allow location access.");
          console.error(error);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  if (!vendor) return <p>Loading vendor details...</p>;

  return (
    <div className={styles.profileContainer}>
      <h2>My Profile</h2>

      <form onSubmit={handleSubmit} className={styles.profileForm}>
        <label>Name</label>
        <input type="text" value={vendor.vendor_name} disabled />

        <label>Email</label>
        <input type="email" value={vendor.vendor_email} disabled />

        <label>Address</label>
        <input type="text" name="vendor_address" value={formData.vendor_address || ''} onChange={handleChange} required />

        <label>Pincode</label>
        <input type="text" name="vendor_pincode" value={formData.vendor_pincode || ''} onChange={handleChange} required />

        <label>Latitude</label>
        <input type="text" name="vendor_lat" value={formData.vendor_lat || ''} onChange={handleChange} required />

        <label>Longitude</label>
        <input type="text" name="vendor_lon" value={formData.vendor_lon || ''} onChange={handleChange} required />

        <button type="button" className={styles.locationBtn} onClick={handleGetLocation}>
          Use My Location
        </button>

        {!showPasswordField ? (
          <>
            <label>Enter current password to update:</label>
            <input type="password" value={originalPassword} onChange={e => setOriginalPassword(e.target.value)} />
            <button type="button" onClick={handlePasswordCheck}>Verify</button>
          </>
        ) : (
          <>
            <label>New Password</label>
            <input type="text" name="vendor_password" value={formData.vendor_password || ''} onChange={handleChange} />
          </>
        )}

        <button type="submit">Update</button>
      </form>

      <button onClick={handleLogout} className={styles.logoutBtn}>
        Logout
      </button>

      {popupImage && (
        <div className={styles.popupOverlay} onClick={closePopup}>
          <div className={styles.popupContent}>
            <img src={popupImage} alt="Vendor" />
            <button onClick={closePopup} className={styles.closeBtn}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorProfile;
