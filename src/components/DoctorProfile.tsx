import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import doctors from '../data/doctors.json';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  available: boolean;
  image: string;
}

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const doctor: Doctor | undefined = doctors.find(
    (doc) => doc.id === parseInt(id || '', 10)
  );

  if (!doctor) {
    return (
      <div className="text-center text-red-600 mt-10 text-lg">
        Doctor not found.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-40 h-40 rounded-full object-cover shadow"
        />
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">{doctor.name}</h2>
          <p className="text-gray-600">{doctor.specialization}</p>
          <p
            className={`mt-2 font-medium ${
              doctor.available ? 'text-green-600' : 'text-red-500'
            }`}
          >
            {doctor.available ? 'Available for Appointments' : 'Not Available'}
          </p>
          <button
            onClick={() => navigate(`/book/${doctor.id}`)}
            disabled={!doctor.available}
            className={`mt-4 px-5 py-2 rounded text-white font-semibold transition-all ${
              doctor.available
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
