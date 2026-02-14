import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const AdminDeliveryRequests = () => {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState("");

  // Fetch all delivery person requests
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await axios.get("http://localhost:5000/delivery-person-requests");
        setRequests(response.data);
      } catch (err) {
        console.error("Error fetching delivery person requests:", err);
      }
    };

    fetchRequests();
  }, []);

  // Handle Accept Request
  const handleAccept = async (id) => {
    try {
      const response = await axios.put(`http://localhost:5000/delivery-person-accept/${id}`);
      setMessage(response.data.message);
      setRequests(requests.filter((request) => request._id !== id)); // Remove the accepted request from the list
    } catch (err) {
      console.error("Error accepting request:", err);
      setMessage("An error occurred while accepting the request.");
    }
  };

  // Handle Reject Request
  const handleReject = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5000/delivery-person-reject/${id}`);
      setMessage(response.data.message);
      setRequests(requests.filter((request) => request._id !== id)); // Remove the rejected request from the list
    } catch (err) {
      console.error("Error rejecting request:", err);
      setMessage("An error occurred while rejecting the request.");
    }
  };

  // Open Dialog with Proof Content
  const handleOpenDialog = (content) => {
    setDialogContent(content);
    setOpenDialog(true);
  };

  // Close Dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDialogContent("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Delivery Person Requests
      </Typography>
      {message && <Typography color="primary">{message}</Typography>}
      {requests.length === 0 ? (
        <Typography>No pending requests.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Photo</TableCell>
                <TableCell>Proof</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell>{request.name}</TableCell>
                  <TableCell>{request.email}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() =>
                        handleOpenDialog(
                          <img
                            src={`http://localhost:5000/uploads/${request.photo}`}
                            alt="Photo"
                            style={{ maxWidth: "100%", maxHeight: "400px" }}
                          />
                        )
                      }
                    >
                      View Photo
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() =>
                        handleOpenDialog(
                          <img
                            src={`http://localhost:5000/uploads/${request.a_proof}`}
                            alt="Proof"
                            style={{ maxWidth: "100%", maxHeight: "400px" }}
                          />
                        )
                      }
                    >
                      View Proof
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleAccept(request._id)}
                      style={{ marginRight: "10px" }}
                    >
                      Accept
                    </Button>
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => handleReject(request._id)}
                    >
                      Reject
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Dialog for Viewing Proofs */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>View Proof</DialogTitle>
        <DialogContent dividers>{dialogContent}</DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AdminDeliveryRequests;