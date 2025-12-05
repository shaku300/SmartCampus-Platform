import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Box,
  Alert,
  Paper,
  MenuItem
} from '@mui/material';
import { createPayment, getPayment } from '../services/api';
import Layout from './Layout';

const Payments = () => {
  const [paymentId, setPaymentId] = useState('');
  const [paymentData, setPaymentData] = useState(null);
  const [newPayment, setNewPayment] = useState({
    amount: '',
    currency: 'USD',
    student_id: '',
    course_id: ''
  });
  const [createdPayment, setCreatedPayment] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const currencies = ['USD', 'EUR', 'GBP', 'INR'];

  const handleGetPayment = async () => {
    if (!paymentId) return;
    
    setLoading(true);
    setError('');
    try {
      const response = await getPayment(paymentId);
      setPaymentData(response.data);
    } catch (error) {
      setError('Payment not found or service unavailable');
      setPaymentData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePayment = async () => {
    if (!newPayment.amount || !newPayment.student_id || !newPayment.course_id) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const paymentRequest = {
        ...newPayment,
        amount: parseFloat(newPayment.amount)
      };
      const response = await createPayment(paymentRequest);
      setCreatedPayment(response.data);
      setNewPayment({ amount: '', currency: 'USD', student_id: '', course_id: '' });
    } catch (error) {
      setError('Failed to process payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Payment Management
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Find Payment
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <TextField
                  label="Payment ID"
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  placeholder="e.g., pay_20231028123456"
                  fullWidth
                />
                <Button
                  variant="contained"
                  onClick={handleGetPayment}
                  disabled={loading}
                >
                  Search
                </Button>
              </Box>

              {paymentData && (
                <Paper sx={{ p: 2, mt: 2 }}>
                  <Typography variant="h6">Payment Details</Typography>
                  <Typography><strong>ID:</strong> {paymentData.id}</Typography>
                  <Typography><strong>Amount:</strong> {paymentData.currency} {paymentData.amount}</Typography>
                  <Typography><strong>Status:</strong> {paymentData.status}</Typography>
                  <Typography><strong>Student ID:</strong> {paymentData.student_id}</Typography>
                  <Typography><strong>Course ID:</strong> {paymentData.course_id}</Typography>
                  <Typography><strong>Created:</strong> {new Date(paymentData.created_at).toLocaleString()}</Typography>
                </Paper>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Process New Payment
              </Typography>
              <TextField
                label="Amount"
                type="number"
                value={newPayment.amount}
                onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                fullWidth
                margin="normal"
                inputProps={{ step: "0.01", min: "0" }}
              />
              <TextField
                select
                label="Currency"
                value={newPayment.currency}
                onChange={(e) => setNewPayment({ ...newPayment, currency: e.target.value })}
                fullWidth
                margin="normal"
              >
                {currencies.map((currency) => (
                  <MenuItem key={currency} value={currency}>
                    {currency}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Student ID"
                value={newPayment.student_id}
                onChange={(e) => setNewPayment({ ...newPayment, student_id: e.target.value })}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Course ID"
                value={newPayment.course_id}
                onChange={(e) => setNewPayment({ ...newPayment, course_id: e.target.value })}
                fullWidth
                margin="normal"
              />
              <Button
                variant="contained"
                onClick={handleCreatePayment}
                disabled={loading}
                sx={{ mt: 2 }}
                fullWidth
              >
                Process Payment
              </Button>

              {createdPayment && (
                <Paper sx={{ p: 2, mt: 2 }}>
                  <Typography variant="h6" color="success.main">
                    Payment Processed Successfully!
                  </Typography>
                  <Typography><strong>Payment ID:</strong> {createdPayment.id}</Typography>
                  <Typography><strong>Amount:</strong> {createdPayment.currency} {createdPayment.amount}</Typography>
                  <Typography><strong>Status:</strong> {createdPayment.status}</Typography>
                  <Typography><strong>Created:</strong> {new Date(createdPayment.created_at).toLocaleString()}</Typography>
                </Paper>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </Container>
    </Layout>
  );
};

export default Payments;