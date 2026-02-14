import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./SearchResults.module.css";
import { Card, CardMedia, CardContent, Typography, Button, Chip, Container } from "@mui/material";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';

const DISTANCE_OPTIONS = [10, 50, 100];

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedDistance, setSelectedDistance] = useState(10);

  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords;
              const response = await fetch(
                `http://127.0.0.1:5000/search?query=${encodeURIComponent(query)}&latitude=${latitude}&longitude=${longitude}`
              );
              const data = await response.json();

              if (response.ok) {
                setResults(data);
                filterResults(data, selectedDistance);
              } else {
                setMessage(data.message || "No results found.");
              }
              setLoading(false);
            },
            (error) => {
              console.error("Error getting location:", error);
              setMessage("Enable location services to see nearby results");
              setLoading(false);
            }
          );
        } else {
          setMessage("Location services not available");
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching search results:", err);
        setMessage("An error occurred. Please try again.");
        setLoading(false);
      }
    };

    if (query) {
      fetchSearchResults();
    }
  }, [query]);

  useEffect(() => {
    filterResults(results, selectedDistance);
  }, [selectedDistance, results]);

  const filterResults = (data, distance) => {
    if (data.length > 0) {
      setFilteredResults(data.filter(result => result.distance <= distance));
    }
  };

  const handleDistanceChange = (distance) => {
    setSelectedDistance(distance);
  };

  const handleProductClick = (productId) => {
    navigate(`/user/product/${productId}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className={styles.container}>
      <div className={styles.header}>
        <Typography variant="h4" className={styles.heading}>
          <SearchIcon className={styles.searchIcon} /> 
          Results for "{query}"
        </Typography>
        
        <div className={styles.distanceFilters}>
          {DISTANCE_OPTIONS.map((distance) => (
            <Chip
              key={distance}
              label={`Within ${distance}km`}
              onClick={() => handleDistanceChange(distance)}
              className={`${styles.distanceChip} ${
                selectedDistance === distance ? styles.activeChip : ""
              }`}
            />
          ))}
          <Chip
            label="100+ km"
            onClick={() => handleDistanceChange(1000)}
            className={`${styles.distanceChip} ${
              selectedDistance === 1000 ? styles.activeChip : ""
            }`}
          />
        </div>
      </div>

      {message ? (
        <Typography variant="body1" className={styles.message}>
          {message}
        </Typography>
      ) : (
        <div className={styles.resultsGrid}>
          {filteredResults.map((result) => (
            <Card 
              key={result._id} 
              className={styles.resultCard}
              onClick={() => handleProductClick(result._id)}
            >
              <CardMedia
  component="img"
  height="200"
  image={result.firstImage || "/default-image.jpg"}
  alt={result.name}
  className={styles.resultImage}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "/default-image.jpg";
  }}
/>

              <CardContent className={styles.cardContent}>
                <Typography gutterBottom variant="h6" component="div" className={styles.resultName}>
                  {result.name}
                </Typography>
                <Typography gutterBottom variant="h6" component="div" className={styles.resultName}>
                  {result.vendor_name}
                </Typography>
                <Typography variant="body2" color="text.secondary" className={styles.resultDescription}>
                ₹{result.price}
                </Typography>
                <div className={styles.footer}>
                  <Typography variant="body1" className={styles.resultPrice}>
                    ₹{result.price}
                  </Typography>
                  <div className={styles.distanceBadge}>
                    <LocationOnIcon fontSize="small" />
                    <Typography variant="body2">
                      {result.distance?.toFixed(1)} km
                    </Typography>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
};

export default SearchResults;