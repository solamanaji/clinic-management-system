import React, { useState, useEffect } from 'react';
import { createAppointment, getSlots } from '../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/BookAppointment.css'; // Import CSS file

export default function BookAppointment() {
  const { doctorId } = useParams();
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSlots() {
      try {
        const res = await getSlots();
        setSlots(res.data);
      } catch (err) {
        console.error('Failed to fetch slots', err);
      }
    }
    fetchSlots();
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await createAppointment({
        patient_name: patientName,
        age: parseInt(age),
        appointment_date: date,
        doctor: doctorId,
        slot: slot
      });
      alert('Appointment booked!');
      navigate('/doctors');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.detail || 'Booking failed'));
    }
  };

  return (
    <div className="book-page">
      <div className="book-overlay">
        <form className="book-form" onSubmit={handleBook}>
          <h2>Book Appointment</h2>
          <input 
            value={patientName} 
            onChange={(e)=>setPatientName(e.target.value)} 
            placeholder="Patient Name" 
            required
          />
          <input 
            type="number" 
            value={age} 
            onChange={(e)=>setAge(e.target.value)} 
            placeholder="Age" 
            required
          />
          <input 
            type="date" 
            value={date} 
            onChange={(e)=>setDate(e.target.value)} 
            required
          />

          <select value={slot} onChange={(e)=>setSlot(e.target.value)} required>
            <option value="">Select a slot</option>
            {slots.map(s => (
              <option key={s.id} value={s.id}>
                {s.start_time} - {s.end_time}
              </option>
            ))}
          </select>

          <button type="submit">Book</button>
        </form>
      </div>
    </div>
  );
}
