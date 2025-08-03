import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Home from the correct path
import Home from './pages/Home';

// Import DoctorProfile from the correct path (it's in the components folder)
import DoctorProfile from './components/DoctorProfile';

// Import the correct component name and path for booking
// I've renamed the component to BookingPage for consistency with your route,
// but the file is named BookAppointmentForm.tsx in your structure.
import BookingPage from './components/BookAppointmentForm';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/book/:id" element={<BookingPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
