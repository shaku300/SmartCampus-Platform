import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Box,
  Alert,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { getCourses, enrollInCourse } from '../services/api';
import Layout from './Layout';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [enrollDialog, setEnrollDialog] = useState({ open: false, courseId: null });
  const [studentId, setStudentId] = useState('');
  const [enrollmentResult, setEnrollmentResult] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getCourses();
      setCourses(response.data);
    } catch (error) {
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleEnrollClick = (courseId) => {
    setEnrollDialog({ open: true, courseId });
    setStudentId('');
    setEnrollmentResult(null);
  };

  const handleEnroll = async () => {
    if (!studentId) {
      setError('Please enter a student ID');
      return;
    }

    try {
      const response = await enrollInCourse(enrollDialog.courseId, studentId);
      setEnrollmentResult(response.data);
      setError('');
    } catch (error) {
      setError('Failed to enroll student');
    }
  };

  const closeDialog = () => {
    setEnrollDialog({ open: false, courseId: null });
    setStudentId('');
    setEnrollmentResult(null);
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Course Catalog
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Button 
          variant="contained" 
          onClick={fetchCourses} 
          disabled={loading}
          sx={{ mb: 3 }}
        >
          {loading ? 'Loading...' : 'Refresh Courses'}
        </Button>

        <Grid container spacing={3}>
          {courses.map((course) => (
            <Grid item xs={12} md={6} lg={4} key={course.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {course.name}
                  </Typography>
                  <Typography color="textSecondary" gutterBottom>
                    Instructor: {course.instructor}
                  </Typography>
                  <Typography variant="body2">
                    Credits: {course.credits}
                  </Typography>
                  <Typography variant="body2">
                    Capacity: {course.enrolled}/{course.capacity}
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      onClick={() => handleEnrollClick(course.id)}
                      disabled={course.enrolled >= course.capacity}
                      fullWidth
                    >
                      {course.enrolled >= course.capacity ? 'Full' : 'Enroll Student'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Dialog open={enrollDialog.open} onClose={closeDialog} maxWidth="sm" fullWidth>
          <DialogTitle>Enroll Student in Course</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Student ID"
              fullWidth
              variant="outlined"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              sx={{ mb: 2 }}
            />
            
            {enrollmentResult && (
              <Alert severity="success">
                Student {enrollmentResult.studentId} successfully enrolled in course {enrollmentResult.courseId}
                <br />
                Enrollment Date: {new Date(enrollmentResult.enrollmentDate).toLocaleDateString()}
              </Alert>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={closeDialog}>Cancel</Button>
            <Button onClick={handleEnroll} variant="contained">
              Enroll
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Layout>
  );
};

export default Courses;