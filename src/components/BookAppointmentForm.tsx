import React, { useState } from 'react';

interface BookAppointmentFormProps {
  doctorName: string;
  onSubmit: (formData: {
    name: string;
    email: string;
    date: string;
    time: string;
  }) => void;
}

const BookAppointmentForm: React.FC<BookAppointmentFormProps> = ({ doctorName, onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !date || !time) {
      alert('Please fill all fields');
      return;
    }

    onSubmit({ name, email, date, time });
    alert(`Appointment booked with Dr. ${doctorName} on ${date} at ${time}`);
    setName('');
    setEmail('');
    setDate('');
    setTime('');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4">Book Appointment with Dr. {doctorName}</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Name</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Email</label>
        <input
          type="email"
          className="w-full px-3 py-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Date</label>
        <input
          type="date"
          className="w-full px-3 py-2 border rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className="mb-6">
        <label className="block mb-1 font-medium">Time</label>
        <input
          type="time"
          className="w-full px-3 py-2 border rounded"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        Book Appointment
      </button>
    </form>
  );
};

export default BookAppointmentForm;
