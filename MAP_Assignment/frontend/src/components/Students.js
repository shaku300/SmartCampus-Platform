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
  Paper
} from '@mui/material';
import { getStudent, createStudent } from '../services/api';
import Layout from './Layout';

const Students = () => {
  const [studentId, setStudentId] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [newStudent, setNewStudent] = useState({ name: '', email: '' });
  const [createdStudent, setCreatedStudent] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetStudent = async () => {
    if (!studentId) return;
    
    setLoading(true);
    setError('');
    try {
      const response = await getStudent(studentId);
      setStudentData(response.data);
    } catch (error) {
      setError('Student not found or service unavailable');
      setStudentData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStudent = async () => {
    if (!newStudent.name || !newStudent.email) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await createStudent(newStudent);
      setCreatedStudent(response.data);
      setNewStudent({ name: '', email: '' });
    } catch (error) {
      setError('Failed to create student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Student Management
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Find Student
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    label="Student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g., 123"
                    fullWidth
                  />
                  <Button
                    variant="contained"
                    onClick={handleGetStudent}
                    disabled={loading}
                  >
                    Search
                  </Button>
                </Box>

                {studentData && (
                  <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6">Student Details</Typography>
                    <Typography><strong>ID:</strong> {studentData.id}</Typography>
                    <Typography><strong>Name:</strong> {studentData.name}</Typography>
                    <Typography><strong>Email:</strong> {studentData.email}</Typography>
                    <Typography><strong>Status:</strong> {studentData.status}</Typography>
                  </Paper>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Create New Student
                </Typography>
                <TextField
                  label="Full Name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  fullWidth
                  margin="normal"
                />
                <TextField
                  label="Email"
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  fullWidth
                  margin="normal"
                />
                <Button
                  variant="contained"
                  onClick={handleCreateStudent}
                  disabled={loading}
                  sx={{ mt: 2 }}
                  fullWidth
                >
                  Create Student
                </Button>

                {createdStudent && (
                  <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6" color="success.main">
                      Student Created Successfully!
                    </Typography>
                    <Typography><strong>ID:</strong> {createdStudent.id}</Typography>
                    <Typography><strong>Name:</strong> {createdStudent.name}</Typography>
                    <Typography><strong>Email:</strong> {createdStudent.email}</Typography>
                    <Typography><strong>Status:</strong> {createdStudent.status}</Typography>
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

export default Students;