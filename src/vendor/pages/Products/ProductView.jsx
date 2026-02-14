import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './ViewGallery.module.css';
import { Modal, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Link } from 'react-router-dom';

const ProductView = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const vendorId = sessionStorage.getItem("vendorId");

  useEffect(() => {
    if (vendorId) {
      fetchProducts();
    } else {
      console.error("No Vendor ID found in sessionStorage!");
    }
  }, [vendorId]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/products?vendorId=${vendorId}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products!', error);
    }
  };

  const handleReadMore = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    setModalOpen(true);
  };

  const handleAddImage = async (productId, e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("product_id", productId);
      formData.append("gallery_photo", file);

      try {
        await axios.post(`http://localhost:5000/api/products/${productId}/gallery`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        fetchProducts();
      } catch (error) {
        console.error('Error adding image!', error);
      }
    }
  };

  const nextImage = () => {
    if (selectedProduct?.gallery.length > 1) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedProduct.gallery.length);
    }
  };

  const prevImage = () => {
    if (selectedProduct?.gallery.length > 1) {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + selectedProduct.gallery.length) % selectedProduct.gallery.length);
    }
  };

  return (
    <section className={styles.featured}>
      <div className={styles.header}>
        <h2 className={styles.sectionTitle} data-aos="fade-up">Products</h2>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/vendor/add-product"
          className={styles.addProductButton}
        >
          <AddIcon /> Add Product
        </Button>
      </div>

      <div className={styles.productGrid}>
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((product) => {
            const latestImage = product.gallery?.length > 0
              ? product.gallery[product.gallery.length - 1].gallery_photo
              : null;

            return (
              <div key={product._id} className={styles.productCard} data-aos="fade-up">
                <div
                  className={styles.productImage}
                  style={{
                    backgroundImage: latestImage ? `url(${latestImage})` : 'url(/default-image.jpg)'
                  }}
                >
                  <div className={styles.imageOverlay} />

                  <label htmlFor={`file-upload-${product._id}`} className={styles.quickView}>
                    <AddIcon style={{ fontSize: '1.5rem', color: 'black' }} />
                  </label>
                  <input
                    id={`file-upload-${product._id}`}
                    type="file"
                    hidden
                    onChange={(e) => handleAddImage(product._id, e)}
                  />
                </div>

                <div className={styles.productInfo}>
                  <div className={styles.cardContent}>
                    <h5 className={styles.cardTitle}>
                      {product.name || "No name available"}
                    </h5>
                  </div>
                  <p className={styles.location}>{product.category_id?.category_name || 'Unknown Category'}</p>

                  <div className={styles.buttonContainer}>
                    <Button
                      className={styles.editButton}
                      variant="outlined"
                      color="primary"
                    >
                      Edit
                    </Button>
                    <Button
                      className={styles.delButton}
                      variant="outlined"
                      color="secondary"
                    >
                      Delete
                    </Button>
                  </div>

                  <div className={styles.readContainer}>
                    <Button
                      className={styles.readMoreButton}
                      variant="contained"
                      color="primary"
                      onClick={() => handleReadMore(product)}
                    >
                      Read More
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <div className={styles.modalContent}>
          {selectedProduct && (
            <>
              <div className={styles.carouselContainer}>
                <button className={styles.carouselButton} onClick={prevImage}>
                  <ArrowBackIosIcon />
                </button>
                <img
                  src={selectedProduct.gallery[currentImageIndex].gallery_photo}
                  alt="Product"
                  className={styles.carouselImage}
                />
                <button className={styles.carouselButton} onClick={nextImage}>
                  <ArrowForwardIosIcon />
                </button>
              </div>

              <h4>{selectedProduct.name}</h4>
              <p><strong>Price:</strong> ${selectedProduct.price}</p>
              <p><strong>Category:</strong> {selectedProduct.category_id?.category_name || 'Unknown'}</p>

              <Button
                variant="contained"
                color="secondary"
                onClick={() => setModalOpen(false)}
              >
                Close
              </Button>
            </>
          )}
        </div>
      </Modal>
    </section>
  );
};

export default ProductView;