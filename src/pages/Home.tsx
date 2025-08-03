import React from 'react';
import DoctorList from '../components/DoctorList';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white p-6 shadow-md">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold">Healthcare Appointment Booking</h1>
          <p className="text-sm mt-1">Find the right doctor and book your appointment easily</p>
        </div>
      </header>

      {/* Doctor List Section */}
      <main className="max-w-6xl mx-auto p-4 mt-6">
        <DoctorList />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
