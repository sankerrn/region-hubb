import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Styles from './ComplaintStatusPage.module.css';

const ComplaintStatus = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const userId = sessionStorage.getItem('userId');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        if (!userId) throw new Error('User not authenticated');

        const response = await fetch(`http://localhost:5000/user/complaints/${userId}`, {
          headers: {
            'Authorization': `Bearer ${sessionStorage.getItem('token')}`,
          },
        });

        if (!response.ok) throw new Error('Failed to fetch complaints');

        const data = await response.json();
        setComplaints(data.data || []);
      } catch (err) {
        console.error('Error fetching complaints:', err);
        setError(err.message);
        if (err.message === 'User not authenticated') navigate('/guest/user-login');
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [userId, navigate]);

  const getStatusColor = (status) => ({
    pending: '#FFA500',
    resolved: '#32CD32',
    rejected: '#FF0000',
  }[status] || '#000000');

  if (loading) return <div className={Styles.loading}>Loading your complaints...</div>;
  if (error) return <div className={Styles.error}>{error}</div>;

  return (
    <div className={Styles.container}>
      <h2 className={Styles.pageTitle}>Your Complaints</h2>

      {complaints.length === 0 ? (
        <div className={Styles.emptyState}>No complaints filed yet.</div>
      ) : (
        <div className={Styles.complaintsGrid}>
          {complaints.map((complaint) => (
            <div key={complaint._id} className={Styles.complaintCard}>
              <div className={Styles.cardTop}>
                <h3 className={Styles.complaintTitle}>{complaint.title}</h3>
                <span
                  className={Styles.statusBadge}
                  style={{ backgroundColor: getStatusColor(complaint.status) }}
                >
                  {complaint.status.toUpperCase()}
                </span>
              </div>

              <div className={Styles.metaInfo}>
                <p><strong>Complaint ID:</strong> {complaint._id}</p>
                {complaint.order_id && <p><strong>Order ID:</strong> {complaint.order_id}</p>}
                {complaint.product?._id && <p><strong>Product ID:</strong> {complaint.product._id}</p>}
                <p><strong>Filed:</strong> {new Date(complaint.createdAt).toLocaleString()}</p>
                {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                  <p><strong>Updated:</strong> {new Date(complaint.updatedAt).toLocaleString()}</p>
                )}
              </div>

              <div className={Styles.complaintBody}>
                <p className={Styles.complaintText}><strong>Your Complaint:</strong> {complaint.content}</p>

                {complaint.reply && (
                  <div className={Styles.replyBox}>
                    <strong>Admin Response:</strong>
                    <p>{complaint.reply}</p>
                  </div>
                )}
              </div>

              {complaint.product && (
                <div className={Styles.productBox}>
                  <img
                    src={
                      complaint.gallery_image?.startsWith('http')
                        ? complaint.gallery_image
                        : `http://localhost:5000${complaint.gallery_image || '/default-product.jpg'}`
                    }
                    alt={complaint.product.name}
                    onError={(e) => (e.target.src = '/default-product.jpg')}
                    className={Styles.productImg}
                  />
                  <div className={Styles.productDetails}>
                    <p><strong>{complaint.product.name}</strong></p>
                    <p>Price: ₹{complaint.product.price}</p>
                    {complaint.purchase && (
                      <>
                        <p>Quantity: {complaint.purchase.quantity}</p>
                        
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintStatus;
