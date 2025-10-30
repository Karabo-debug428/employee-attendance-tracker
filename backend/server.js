const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS enabled
app.use(cors());
app.use(express.json());

// Simple in-memory storage for testing
let attendanceRecords = [
  {
    id: 1,
    employeeName: 'Karabo Moloi',
    employeeID: 'EMP001',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
    created_at: new Date().toISOString()
  },
  {
    id: 2, 
    employeeName: 'Thato Mokoena',
    employeeID: 'EMP002',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
    created_at: new Date().toISOString()
  }
];

// ✅ ADD THIS: GET all attendance records
app.get('/api/attendance', (req, res) => {
  console.log('📊 Fetching all attendance records...');
  res.json(attendanceRecords);
});

// ✅ ADD THIS: POST new attendance record
app.post('/api/attendance', (req, res) => {
  console.log('📝 Adding new attendance record:', req.body);
  
  const { employeeName, employeeID, date, status } = req.body;

  // Validation
  if (!employeeName || !employeeID || !date || !status) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newRecord = {
    id: attendanceRecords.length + 1,
    employeeName,
    employeeID,
    date,
    status,
    created_at: new Date().toISOString()
  };

  attendanceRecords.push(newRecord);
  
  console.log('✅ Record added successfully. Total records:', attendanceRecords.length);
  res.status(201).json({ 
    message: 'Attendance recorded successfully', 
    id: newRecord.id 
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    message: 'Employee Attendance Tracker API is running',
    database: 'In-memory storage',
    status: 'Operational',
    records: attendanceRecords.length
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Employee Attendance Tracker API',
    endpoints: {
      health: 'GET /api/health',
      getAttendance: 'GET /api/attendance',
      addAttendance: 'POST /api/attendance'
    },
    totalRecords: attendanceRecords.length
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: 'Something went wrong on our end'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🎯 EMPLOYEE ATTENDANCE TRACKER - BIWA2110 LAB TEST');
  console.log('='.repeat(60));
  console.log(`✅ Backend Server: http://localhost:${PORT}`);
  console.log(`📊 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Sample Data: ${attendanceRecords.length} records loaded`);
  console.log('='.repeat(60));
  console.log('🚀 READY FOR TESTING! Try these URLs:');
  console.log('   Frontend: http://localhost:3000');
  console.log('   API Test: http://localhost:5000/api/attendance');
  console.log('='.repeat(60));
});