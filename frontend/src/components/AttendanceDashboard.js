import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const AttendanceDashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/attendance`);
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-3">Loading attendance records...</span>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-info text-white">
        <h4 className="mb-0">
          <i className="fas fa-tachometer-alt me-2"></i>
          Attendance Dashboard
        </h4>
        <small>View and manage all attendance records</small>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-4">
                    <i className="fas fa-inbox fa-2x mb-3 d-block"></i>
                    No attendance records found
                  </td>
                </tr>
              ) : (
                attendance.map((record) => (
                  <tr key={record.id}>
                    <td className="fw-semibold">{record.employeeName}</td>
                    <td><code>{record.employeeID}</code></td>
                    <td>{new Date(record.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</td>
                    <td>
                      <span className={`badge ${record.status === 'Present' ? 'bg-success' : 'bg-danger'}`}>
                        {record.status === 'Present' ? 
                          <i className="fas fa-check me-1"></i> : 
                          <i className="fas fa-times me-1"></i>
                        }
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-3 text-muted small">
          <i className="fas fa-chart-bar me-1"></i>
          Showing {attendance.length} attendance records
        </div>
      </div>
    </div>
  );
};

export default AttendanceDashboard;