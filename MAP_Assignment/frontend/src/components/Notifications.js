import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Alert,
  Paper,
  MenuItem
} from '@mui/material';
import { sendNotification } from '../services/api';
import Layout from './Layout';

const Notifications = () => {
  const [notification, setNotification] = useState({
    recipient: '',
    subject: '',
    message: '',
    type: 'email'
  });
  const [sentNotification, setSentNotification] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const notificationTypes = [
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push Notification' }
  ];

  const handleSendNotification = async () => {
    if (!notification.recipient || !notification.subject || !notification.message) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await sendNotification(notification);
      setSentNotification(response.data);
      setNotification({ recipient: '', subject: '', message: '', type: 'email' });
    } catch (error) {
      setError('Failed to send notification');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickNotification = (template) => {
    setNotification({
      ...notification,
      ...template
    });
  };

  const templates = [
    {
      subject: 'Course Enrollment Confirmation',
      message: 'You have been successfully enrolled in the course. Please check your schedule for class times.',
      recipient: 'student@university.edu'
    },
    {
      subject: 'Payment Confirmation',
      message: 'Your payment has been processed successfully. Thank you for your payment.',
      recipient: 'student@university.edu'
    },
    {
      subject: 'Assignment Reminder',
      message: 'This is a reminder that your assignment is due tomorrow. Please submit it on time.',
      recipient: 'student@university.edu'
    }
  ];

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Notification Center
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Send Notification
              </Typography>
              
              <TextField
                label="Recipient"
                value={notification.recipient}
                onChange={(e) => setNotification({ ...notification, recipient: e.target.value })}
                fullWidth
                margin="normal"
                placeholder="email@example.com or phone number"
              />
              
              <TextField
                select
                label="Type"
                value={notification.type}
                onChange={(e) => setNotification({ ...notification, type: e.target.value })}
                fullWidth
                margin="normal"
              >
                {notificationTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </TextField>
              
              <TextField
                label="Subject"
                value={notification.subject}
                onChange={(e) => setNotification({ ...notification, subject: e.target.value })}
                fullWidth
                margin="normal"
              />
              
              <TextField
                label="Message"
                value={notification.message}
                onChange={(e) => setNotification({ ...notification, message: e.target.value })}
                fullWidth
                multiline
                rows={4}
                margin="normal"
              />
              
              <Button
                variant="contained"
                onClick={handleSendNotification}
                disabled={loading}
                sx={{ mt: 2 }}
                fullWidth
              >
                {loading ? 'Sending...' : 'Send Notification'}
              </Button>

              {sentNotification && (
                <Paper sx={{ p: 2, mt: 2 }}>
                  <Typography variant="h6" color="success.main">
                    Notification Sent Successfully!
                  </Typography>
                  <Typography><strong>ID:</strong> {sentNotification.id}</Typography>
                  <Typography><strong>Recipient:</strong> {sentNotification.recipient}</Typography>
                  <Typography><strong>Type:</strong> {sentNotification.type}</Typography>
                  <Typography><strong>Status:</strong> {sentNotification.status}</Typography>
                  <Typography><strong>Sent:</strong> {new Date(sentNotification.created_at).toLocaleString()}</Typography>
                </Paper>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Templates
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Click to use a template
              </Typography>
              
              {templates.map((template, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  onClick={() => handleQuickNotification(template)}
                  sx={{ mb: 1, display: 'block', textAlign: 'left' }}
                  fullWidth
                >
                  {template.subject}
                </Button>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </Container>
    </Layout>
  );
};

export default Notifications;