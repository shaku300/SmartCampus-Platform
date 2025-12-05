const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'course-service' });
});

// Get all courses
app.get('/courses', (req, res) => {
  res.json([
    {
      id: '1',
      name: 'Computer Science 101',
      credits: 3,
      instructor: 'Dr. Smith',
      capacity: 30,
      enrolled: 25
    },
    {
      id: '2',
      name: 'Mathematics 201',
      credits: 4,
      instructor: 'Prof. Johnson',
      capacity: 25,
      enrolled: 20
    }
  ]);
});

// Get course by ID
app.get('/courses/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    id,
    name: 'Computer Science 101',
    credits: 3,
    instructor: 'Dr. Smith',
    capacity: 30,
    enrolled: 25
  });
});

// Enroll student in course
app.post('/courses/:id/enroll', (req, res) => {
  const { id } = req.params;
  const { studentId } = req.body;
  
  res.json({
    courseId: id,
    studentId,
    enrollmentDate: new Date().toISOString(),
    status: 'enrolled'
  });
});

app.listen(PORT, () => {
  console.log(`Course service running on port ${PORT}`);
});