import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Modal, Button } from 'react-bootstrap';
import Styles from './DeliveryPersonProofs.module.css';

const DeliveryPersonProofs = () => {
  const [deliveryPersons, setDeliveryPersons] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDeliveryPersons = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/delivery-persons');
        setDeliveryPersons(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch delivery persons');
        setLoading(false);
      }
    };
    fetchDeliveryPersons();
  }, []);

  const viewDetails = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/delivery-persons/${id}`);
      setSelectedPerson(response.data);
      setShowModal(true);
    } catch (err) {
      setError('Failed to fetch delivery person details');
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/delivery-persons/${id}`, { status: newStatus });
      setDeliveryPersons(persons => persons.map(person => 
        person._id === id ? { ...person, status: newStatus } : person
      ));
      if (selectedPerson?._id === id) {
        setSelectedPerson({ ...selectedPerson, status: newStatus });
      }
    } catch (err) {
      setError('Failed to update status');
    }
  };

  if (loading) return <div className={Styles.loading}>Loading...</div>;
  if (error) return <div className={Styles.error}>{error}</div>;

  return (
    <div className={Styles.container}>
      <h2>Delivery Person Verification</h2>
      
      <div className={Styles.tableContainer}>
        <table className={Styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {deliveryPersons.map(person => (
              <tr key={person._id}>
                <td>{person.name}</td>
                <td>{person.email}</td>
                <td>
                  <span className={`${Styles.status} ${person.status === 'active' ? Styles.active : Styles.inactive}`}>
                    {person.status}
                  </span>
                </td>
                <td>
                  <button 
                    className={Styles.viewButton}
                    onClick={() => viewDetails(person._id)}
                  >
                    View Proofs
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Proofs Modal */}
      {selectedPerson && (
        <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{selectedPerson.name}'s Verification Documents</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className={Styles.proofsContainer}>
              <div className={Styles.proofSection}>
                <h4>Address Proof</h4>
                <div className={Styles.documentPreview}>
                  {selectedPerson.a_proof.endsWith('.pdf') ? (
                    <iframe 
                      src={`http://localhost:5000/${selectedPerson.a_proof}`} 
                      title="Address Proof"
                      className={Styles.documentFrame}
                    />
                  ) : (
                    <img 
                      src={`http://localhost:5000/${selectedPerson.a_proof}`} 
                      alt="Address Proof" 
                      className={Styles.documentImage}
                    />
                  )}
                </div>
              </div>
              
              <div className={Styles.proofSection}>
                <h4>Photo ID</h4>
                <div className={Styles.documentPreview}>
                  <img 
                    src={`http://localhost:5000/${selectedPerson.photo}`} 
                    alt="Delivery Person Photo" 
                    className={Styles.documentImage}
                  />
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <div className={Styles.statusControls}>
              <span>Current Status: </span>
              <select
                value={selectedPerson.status}
                onChange={(e) => updateStatus(selectedPerson._id, e.target.value)}
                className={Styles.statusSelect}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
};

export default DeliveryPersonProofs;