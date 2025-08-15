import React, { useEffect, useState } from 'react';
import { fetchAppointments } from '../api/api';

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments().then(res => setAppointments(res.data));
  }, []);

  return (
    <div>
      <h2>My Appointments</h2>
      {appointments.map(a => (
        <div key={a.id}>
          <p>{a.patient_name} with Doctor {a.doctor_name}  on {a.appointment_date} (Slot {a.slot_time})</p>
        </div>
      ))}
    </div>
  );
}
