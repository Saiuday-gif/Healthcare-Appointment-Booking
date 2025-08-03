import React from 'react';
import { Link } from 'react-router-dom';

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  available: boolean;
  image: string;
}

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <Link
      to={`/doctor/${doctor.id}`}
      className="block bg-white border rounded-lg shadow-md hover:shadow-lg transition duration-200 p-4"
    >
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h2 className="text-xl font-semibold text-gray-800">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <span
        className={`text-sm font-medium ${
          doctor.available ? 'text-green-600' : 'text-red-500'
        }`}
      >
        {doctor.available ? 'Available' : 'Unavailable'}
      </span>
    </Link>
  );
};

export default DoctorCard;
