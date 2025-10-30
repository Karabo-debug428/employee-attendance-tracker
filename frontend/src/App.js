import React, { useState } from 'react';
import AttendanceForm from './components/AttendanceForm';
import AttendanceDashboard from './components/AttendanceDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('form');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAttendanceAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <header className="bg-dark text-white shadow-sm">
        <div className="container py-3">
          <div className="row align-items-center">
            <div className="col">
              <h1 className="h3 mb-1">
                <i className="fas fa-user-check me-2"></i>
                Employee Attendance Tracker
              </h1>
              <small className="text-light">BIWA2110 Lab Test - React + Node.js + MySQL</small>
            </div>
            <div className="col-auto">
              <span className="badge bg-success">Railway MySQL</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow-1 bg-light">
        <div className="container py-4">
          {/* Navigation Tabs */}
          <nav className="mb-4">
            <div className="nav nav-pills nav-fill">
              <button
                className={`nav-link ${activeTab === 'form' ? 'active' : ''}`}
                onClick={() => setActiveTab('form')}
              >
                <i className="fas fa-edit me-2"></i>
                Mark Attendance
              </button>
              <button
                className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                <i className="fas fa-table me-2"></i>
                View Dashboard
              </button>
            </div>
          </nav>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'form' && (
              <div className="tab-pane fade show active">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <AttendanceForm onAttendanceAdded={handleAttendanceAdded} />
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'dashboard' && (
              <div className="tab-pane fade show active">
                <AttendanceDashboard key={refreshKey} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light mt-auto">
        <div className="container py-4">
          <div className="row">
            <div className="col-md-6">
              <h5 className="fw-bold">
                <i className="fas fa-graduation-cap me-2"></i>
                BIWA2110 Web Application Development
              </h5>
              <p className="mb-2 small text-muted">
                Employee Attendance Tracker - Lab Test 2A
              </p>
              <p className="small text-muted mb-0">
                Full-stack application with React, Node.js, and MySQL
              </p>
            </div>
            
            <div className="col-md-3">
              <h6 className="fw-semibold">Technologies Used</h6>
              <ul className="list-unstyled small text-muted">
                <li><i className="fas fa-check-circle me-1 text-success"></i> React.js</li>
                <li><i className="fas fa-check-circle me-1 text-success"></i> Node.js</li>
                <li><i className="fas fa-check-circle me-1 text-success"></i> Express.js</li>
                <li><i className="fas fa-check-circle me-1 text-success"></i> MySQL</li>
              </ul>
            </div>
            
            <div className="col-md-3">
              <h6 className="fw-semibold">Features</h6>
              <ul className="list-unstyled small text-muted">
                <li><i className="fas fa-plus me-1 text-info"></i> Mark Attendance</li>
                <li><i className="fas fa-list me-1 text-info"></i> View Records</li>
                <li><i className="fas fa-search me-1 text-info"></i> Search & Filter</li>
                <li><i className="fas fa-trash me-1 text-info"></i> Delete Records</li>
              </ul>
            </div>
          </div>
          
          <hr className="my-3 border-secondary" />
          
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="small text-muted mb-0">
                <i className="fas fa-database me-1"></i>
                Database: Railway MySQL | 
                <i className="fas fa-server ms-2 me-1"></i>
                Backend: Node.js/Express |
                <i className="fas fa-desktop ms-2 me-1"></i>
                Frontend: React.js
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="small text-muted mb-0">
                <i className="fas fa-user me-1"></i>
                Developed for Limkokwing University | 
                <i className="fas fa-calendar ms-2 me-1"></i>
                Semester 1, Week 13
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;