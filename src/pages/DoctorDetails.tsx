import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import doctors from '../data/doctors.json';

const DoctorDetails: React.FC = () => {
  const navigate = useNavigate();
  const { selectedDoctorId } = useAppContext();

  const doctor = doctors.find((doc) => doc.id === selectedDoctorId);

  const handleBookAppointment = () => {
    navigate('/book');
  };

  if (!doctor) {
    return (
      <section className="text-center mt-20">
        <h1 className="text-xl font-bold text-red-600">No doctor selected.</h1>
        <p className="text-gray-600 mt-2">Please go back and choose a doctor.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Back to List
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto mt-10 px-4">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-32 h-32 rounded-full object-cover mb-4"
          />
          <h2 className="text-2xl font-bold text-gray-800">{doctor.name}</h2>
          <p className="text-gray-500">{doctor.specialization}</p>
          <p className="mt-4 text-sm text-gray-600">
            {doctor.description || 'No detailed description available.'}
          </p>
          <p className="mt-4 text-md">
            Status:{' '}
            <span className={doctor.available ? 'text-green-600' : 'text-red-500'}>
              {doctor.available ? 'Available' : 'Unavailable'}
            </span>
          </p>
          {doctor.available && (
            <button
              onClick={handleBookAppointment}
              className="mt-6 px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Book Appointment
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default DoctorDetails;
