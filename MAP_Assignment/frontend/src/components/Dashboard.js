import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Button,
  Typography,
  Box,
  Chip
} from '@mui/material';
import {
  People as PeopleIcon,
  School as SchoolIcon,
  Payment as PaymentIcon,
  Notifications as NotificationsIcon,
  MonitorHeart as HealthIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { checkHealth } from '../services/api';
import Layout from './Layout';

const Dashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [healthStatus, setHealthStatus] = useState({});

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const status = await checkHealth();
        setHealthStatus(status);
      } catch (error) {
        console.error('Failed to fetch health status:', error);
      }
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const serviceNames = {
    '8001': 'Auth Service',
    '8002': 'Student Service', 
    '8003': 'Course Service',
    '8004': 'Payment Service',
    '8005': 'Notification Service'
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <HealthIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Service Health Status
                </Typography>
                <Grid container spacing={2}>
                  {Object.entries(healthStatus).map(([port, status]) => (
                    <Grid item xs={12} sm={6} md={4} key={port}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" sx={{ mr: 1 }}>
                          {serviceNames[port]}:
                        </Typography>
                        <Chip
                          label={status.status || 'unknown'}
                          color={status.status === 'healthy' ? 'success' : 'error'}
                          size="small"
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <PeopleIcon sx={{ mr: 1 }} />
                  Students
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Manage student records and enrollment
                </Typography>
                <Button 
                  variant="contained" 
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/students')}
                >
                  View Students
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <SchoolIcon sx={{ mr: 1 }} />
                  Courses
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Browse course catalog and manage enrollment
                </Typography>
                <Button 
                  variant="contained" 
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/courses')}
                >
                  View Courses
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <PaymentIcon sx={{ mr: 1 }} />
                  Payments
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Process payments and view transaction history
                </Typography>
                <Button 
                  variant="contained" 
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/payments')}
                >
                  View Payments
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <NotificationsIcon sx={{ mr: 1 }} />
                  Notifications
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Send notifications and manage communication
                </Typography>
                <Button 
                  variant="contained" 
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/notifications')}
                >
                  Send Notification
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};

export default Dashboard;