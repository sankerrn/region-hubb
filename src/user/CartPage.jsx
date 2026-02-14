import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Styles from "./CartPage.module.css";
import axios from "axios";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState("");
  const userId = sessionStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:5000/cart/${userId}`);
        const data = response.data;

        if (data.cartItems && data.cartItems.length > 0) {
          setCartItems(data.cartItems);
        } else {
          setMessage(data.message || "Your cart is empty.");
        }
      } catch (err) {
        console.error("Error fetching cart items:", err);
        setMessage("An error occurred. Please try again.");
      }
    };

    if (userId) fetchCartItems();
  }, [userId]);

  const handleRemoveItem = async (itemId) => {
    try {
      const response = await axios.delete(`http://127.0.0.1:5000/cart/${itemId}`);
      if (response.status === 200) {
        setCartItems((prevItems) => prevItems.filter((item) => item._id !== itemId));
        setMessage("Item removed successfully.");
      } else {
        setMessage("Failed to remove item.");
      }
    } catch (err) {
      console.error("Error removing item:", err);
      setMessage("An error occurred. Please try again.");
    }
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      const response = await axios.put(`http://127.0.0.1:5000/cart/update`, {
        itemId,
        qty: newQuantity,
      });

      if (response.status === 200) {
        setCartItems((prevItems) =>
          prevItems.map((item) =>
            item._id === itemId
              ? {
                  ...item,
                  qty: newQuantity,
                  cart_price: item.product_price * newQuantity,
                }
              : item
          )
        );
        setMessage("Quantity updated successfully.");
      } else {
        setMessage("Failed to update quantity.");
      }
    } catch (err) {
      console.error("Error updating quantity:", err);
      setMessage("An error occurred. Please try again.");
    }
  };

  const handleBuyNow = () => {
    const orderId = cartItems.length > 0 ? cartItems[0].order_id : null;

    if (!orderId) {
      setMessage("No order associated with the cart items.");
      return;
    }

    const totalAmount = cartItems.reduce((sum, item) => sum + item.cart_price, 0);

    navigate("../payment", {
      state: { userId, orderId, totalAmount },
    });
  };

  if (message && cartItems.length === 0) {
    return <p className={Styles.message}>{message}</p>;
  }

  return (
    <div className={Styles.container}>
      <h1 className={Styles.heading}>Your Cart</h1>
      <div className={Styles.cartItems}>
        {cartItems.map((item) => (
          <div key={item._id} className={Styles.cartItem}>
            <img
              src={item.firstImage || "/default-image.jpg"}
              alt={item.product_name}
              className={Styles.productImage}
            />
            <div className={Styles.details}>
              <h2 className={Styles.productName}>{item.product_name}</h2>
              <p className={Styles.productPrice}>Price: ₹{item.product_price}</p>
              <div className={Styles.quantityControls}>
                <button
                  onClick={() => handleUpdateQuantity(item._id, item.qty - 1)}
                  className={Styles.quantityButton}
                >
                  -
                </button>
                <span className={Styles.quantity}>{item.qty}</span>
                <button
                  onClick={() => handleUpdateQuantity(item._id, item.qty + 1)}
                  className={Styles.quantityButton}
                >
                  +
                </button>
              </div>
              <p className={Styles.totalPrice}>Total: ₹{item.cart_price}</p>
              <button
                onClick={() => handleRemoveItem(item._id)}
                className={Styles.removeButton}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className={Styles.totalAmountContainer}>
        <h2 className={Styles.totalAmount}>
          Total Amount: ₹{cartItems.reduce((sum, item) => sum + item.cart_price, 0)}
        </h2>
      </div>
      <button onClick={handleBuyNow} className={Styles.buyButton}>
        Buy Now
      </button>
    </div>
  );
};

export default CartPage;
