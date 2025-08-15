import React, { useEffect, useState } from 'react';
import { fetchDoctors, fetchDoctorLeaves, fetchAppointments, fetchProfile } from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../css/DoctorListPage.css';  // Import CSS file

export default function DoctorListPage() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors().then(res => setDoctors(res.data));
    fetchAppointments().then(res => setAppointments(res.data));
  }, []);

  const showLeaves = (doctorId) => {
    setSelectedDoctor(doctorId);
    fetchDoctorLeaves(doctorId).then(res => setLeaves(res.data));
  };

  const handleProfileClick = () => {
    fetchProfile().then(res => {
      setProfile(res.data);
      setShowProfile(true);
    });
  };

  return (
    <div className="doctor-page">
      {/* Top bar */}
      <div className="top-bar">
        <button className="profile-btn" onClick={handleProfileClick}>My Profile</button>
      </div>

      <div className="content-container">
        {/* Left: Doctors list */}
        <div className="doctors-section">
          <h2>Doctors</h2>
          {doctors.map(doc => (
            <div key={doc.id} className="doctor-card">
              <p><strong>{doc.name}</strong> - {doc.speciality} ({doc.department})</p>
              <div className="doctor-actions">
                <button onClick={() => navigate(`/book/${doc.id}`)}>Book Appointment</button>
                <button onClick={() => showLeaves(doc.id)}>Show Leaves</button>
              </div>

              {selectedDoctor === doc.id && (
                <div className="leaves-box">
                  <h4>Leaves for {doc.name}</h4>
                  {leaves.length === 0 ? (
                    <p>No leaves assigned.</p>
                  ) : (
                    leaves.map(l => (
                      <p key={l.id}>{l.date} — {l.slot.start_time} to {l.slot.end_time}</p>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: My Appointments */}
        <div className="appointments-section">
          <h2>My Appointments</h2>
          {appointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            appointments.map(a => (
              <div key={a.id} className="appointment-card">
                <p>
                  {a.patient_name} with Dr. {a.doctor_name} on {a.appointment_date} (Slot {a.slot_time})
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Profile Popup */}
      {showProfile && profile && (
        <div className="profile-overlay">
          <div className="profile-popup">
            <h3>My Profile</h3>
            <p><strong>Username:</strong> {profile.username}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>First Name:</strong> {profile.first_name}</p>
            <p><strong>Last Name:</strong> {profile.last_name}</p>
            <button onClick={() => setShowProfile(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
