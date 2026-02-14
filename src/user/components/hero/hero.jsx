import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

const HeroSection = () => {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [locationFetched, setLocationFetched] = useState(false); // Track if location is fetched
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  // Fetch the saved location from the database on component mount
  useEffect(() => {
    const fetchSavedLocation = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/get-coordinates?user_id=${userId}`);
        const result = await response.json();
        if (response.ok && result.latitude && result.longitude) {
          setLatitude(result.latitude);
          setLongitude(result.longitude);
          setLocationFetched(true); // Mark location as fetched
        } else {
          console.error("No saved location found.");
        }
      } catch (error) {
        console.error("Error fetching saved location:", error);
      }
    };

    fetchSavedLocation();
  }, [userId]);

  const handleFetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          setLocationFetched(true); // Mark location as fetched
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    } else {
      console.error("Geolocation not supported by this browser.");
    }
  };

  const handleSaveCoordinates = async () => {
    if (latitude !== null && longitude !== null) {
      try {
        const response = await fetch("http://localhost:5000/api/save-coordinates", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_id: userId, latitude, longitude }),
        });

        const result = await response.json();
        if (response.ok) {
          console.log("Coordinates saved successfully:", result);
          navigate("/user/viewproducts"); // Navigate after saving
        } else {
          console.error("Error saving coordinates:", result.message);
        }
      } catch (error) {
        console.error("Request failed:", error);
      }
    } else {
      console.error("Location not available. Try again.");
    }
  };

  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <h1 style={styles.title}>
          Explore & Shop Locally with <span style={styles.brand}>RegionHub</span>
        </h1>
        <p style={styles.subtitle}>
          Find the best products from nearby stores and support small businesses.
        </p>

        <div style={styles.locationBox}>
          <FaMapMarkerAlt style={styles.icon} />
          <input
            type="text"
            placeholder="Click 'Fetch Location' to get your location"
            value={
              locationFetched
                ? `Lat: ${latitude}, Long: ${longitude}`
                : "No location saved"
            }
            readOnly
            style={styles.input}
          />
          <button onClick={handleFetchLocation} style={styles.fetchButton}>
            Fetch Location
          </button>
          <button onClick={handleSaveCoordinates} style={styles.saveButton}>
            Save Location
          </button>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    height: "60vh",
    width: "100%",
    background: "linear-gradient(135deg, #111 40%, #222 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    borderTop: "2px solid rgba(255, 255, 255, 0.1)",
  },
  content: {
    maxWidth: "600px",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  brand: {
    color: "#FF6B00",
  },
  subtitle: {
    fontSize: "1rem",
    marginBottom: "20px",
    opacity: 0.8,
  },
  locationBox: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
    backdropFilter: "blur(8px)",
  },
  icon: {
    color: "#FF6B00",
    fontSize: "20px",
    marginRight: "10px",
  },
  input: {
    border: "none",
    outline: "none",
    padding: "8px",
    fontSize: "14px",
    flex: 1,
    borderRadius: "4px",
    backgroundColor: "transparent",
    color: "#fff",
    caretColor: "#FF6B00",
  },
  fetchButton: {
    backgroundColor: "#007BFF",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
    fontWeight: "bold",
    marginLeft: "10px",
    transition: "0.3s",
  },
  saveButton: {
    backgroundColor: "#FF6B00",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
    fontWeight: "bold",
    marginLeft: "10px",
    transition: "0.3s",
  },
};

export default HeroSection;