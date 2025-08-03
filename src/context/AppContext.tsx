import React, { createContext, useContext, useState, type ReactNode } from 'react';

// Define the structure of an appointment
interface Appointment {
  patientName: string;
  email: string;
  dateTime: string;
  doctorId: number;
}

// Define the shape of the context
interface AppContextType {
  selectedDoctorId: number | null;
  setSelectedDoctorId: (id: number | null) => void;
  appointment: Appointment | null;
  setAppointment: (appointment: Appointment | null) => void;
}

// Create the context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  return (
    <AppContext.Provider
      value={{
        selectedDoctorId,
        setSelectedDoctorId,
        appointment,
        setAppointment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the AppContext
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
