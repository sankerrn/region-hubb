import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Styles from './ComplaintForm.module.css';

const ComplaintForm = () => {
  const { cartId } = useParams();
  const navigate = useNavigate();
  const userId = sessionStorage.getItem('userId');
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/user/complaint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...formData,
          cart_id: cartId,
          user_id: userId,
          status: 'pending' // Default status
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to submit complaint');

      alert('Complaint submitted successfully!');
      navigate('/user/complaintstatus');
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={Styles.container}>
      <div className={Styles.header}>
        <h1>FILE A COMPLAINT</h1>
        <p>Cart Reference: #{cartId.slice(-6).toUpperCase()}</p>
      </div>

      <form onSubmit={handleSubmit} className={Styles.form}>
        <div className={Styles.formGroup}>
          <label htmlFor="title">Complaint Title*</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief summary of your complaint"
            required
            maxLength={100}
          />
        </div>

        <div className={Styles.formGroup}>
          <label htmlFor="content">Complaint Details*</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Please describe your issue in detail..."
            rows={6}
            required
            minLength={20}
          />
          <p className={Styles.hint}>Minimum 20 characters required</p>
        </div>

        <div className={Styles.buttonGroup}>
          <button
            type="button"
            className={Styles.cancelButton}
            onClick={() => navigate(-1)}
          >
            CANCEL
          </button>
          <button
            type="submit"
            className={Styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'SUBMITTING...' : 'SUBMIT COMPLAINT'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ComplaintForm;