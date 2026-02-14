import React, { useState, useEffect } from 'react';
import Styles from './AdminComplaintsPage.module.css';

const AdminComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [activeComplaint, setActiveComplaint] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await fetch('http://localhost:5000/admin/complaints', {
          headers: {
            'Authorization': `Bearer ${sessionStorage.getItem('adminToken')}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch complaints');
        }

        const data = await response.json();
        setComplaints(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const handleReplySubmit = async (complaintId) => {
    try {
      const response = await fetch(`http://localhost:5000/admin/complaints/${complaintId}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({
          reply: replyText,
          status: 'resolved' // or let admin select status
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit reply');
      }

      const updatedComplaints = complaints.map(complaint => 
        complaint._id === complaintId 
          ? { ...complaint, reply: replyText, status: 'resolved' } 
          : complaint
      );
      
      setComplaints(updatedComplaints);
      setReplyText('');
      setActiveComplaint(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className={Styles.loading}>Loading complaints...</div>;
  }

  if (error) {
    return <div className={Styles.error}>{error}</div>;
  }

  return (
    <div className={Styles.container}>
      <h1>Customer Complaints</h1>
      
      {complaints.length === 0 ? (
        <div className={Styles.emptyState}>No complaints found</div>
      ) : (
        <div className={Styles.complaintsList}>
          {complaints.map(complaint => (
            <div key={complaint._id} className={Styles.complaintCard}>
              <div className={Styles.complaintHeader}>
                <h2>{complaint.title}</h2>
                <span 
                  className={`${Styles.status} ${complaint.status === 'pending' ? Styles.pending : 
                    complaint.status === 'resolved' ? Styles.resolved : Styles.rejected}`}
                >
                  {complaint.status.toUpperCase()}
                </span>
              </div>

              <div className={Styles.meta}>
                <span>Complaint ID: {complaint._id}</span>
                <span>User ID: {complaint.user_id}</span>

                <span>Submitted: {new Date(complaint.createdAt).toLocaleString()}</span>
              </div>

              <div className={Styles.content}>
                <h3>Complaint Details:</h3>
                <p>{complaint.content}</p>
              </div>

              <div className={Styles.productInfo}>
                <h3>Related Product:</h3>
                <div className={Styles.productCard}>
                <img 
  src={
    complaint.gallery_image && complaint.gallery_image.startsWith('http') 
      ? complaint.gallery_image 
      : `http://localhost:5000${complaint.gallery_image || '/default-product.jpg'}`
  }
  alt="Product"
  onError={(e) => {
    const fallback = '/default-product.jpg';
    if (!e.target.src.includes(fallback)) {
      e.target.onerror = null; // prevent infinite loop
      e.target.src = fallback;
    }
  }}
/>

                  <div>
                    <h4>{complaint.product?.name}</h4>
                    <p>Price: ₹{complaint.product?.price}</p>
                    <p>Order Qty: {complaint.quantity || '4'} </p>
                  </div>
                </div>
              </div>

              {complaint.reply ? (
                <div className={Styles.replySection}>
                  <h3>Admin Response:</h3>
                  <p>{complaint.reply}</p>
                </div>
              ) : (
                activeComplaint === complaint._id ? (
                  <div className={Styles.replyForm}>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Enter your response..."
                      rows={4}
                    />
                    <div className={Styles.formActions}>
                      <button 
                        onClick={() => setActiveComplaint(null)}
                        className={Styles.cancelButton}
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => handleReplySubmit(complaint._id)}
                        className={Styles.submitButton}
                      >
                        Submit Response
                      </button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setActiveComplaint(complaint._id)}
                    className={Styles.replyButton}
                  >
                    Reply to Complaint
                  </button>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminComplaintsPage;