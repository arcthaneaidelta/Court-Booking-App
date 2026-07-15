import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { addDays, setHours, setMinutes } from 'date-fns';

export type CourtType = 'Tennis' | 'Padel';

export interface Court {
  id: string;
  name: string;
  type: CourtType;
}

export interface Booking {
  id: string;
  courtId: string;
  userId: string;
  userName: string;
  date: Date;
  durationMinutes: number; // 60, 90, 120
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

interface DemoStateContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
  courts: Court[];
  addCourt: (court: Court) => void;
  removeCourt: (id: string) => void;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id'>) => boolean; // returns false if double booked
  cancelBooking: (id: string) => void;
}

const DemoStateContext = createContext<DemoStateContextType | undefined>(undefined);

// Dummy Initial Data
const INITIAL_COURTS: Court[] = [
  { id: 'c1', name: 'Center Court', type: 'Tennis' },
  { id: 'c2', name: 'Court 2', type: 'Tennis' },
  { id: 'p1', name: 'Padel Pro 1', type: 'Padel' },
  { id: 'p2', name: 'Padel Pro 2', type: 'Padel' },
];

const today = new Date();
const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    courtId: 'c1',
    userId: 'u2',
    userName: 'John Doe',
    date: setMinutes(setHours(addDays(today, 1), 10), 0), // Tomorrow 10:00 AM
    durationMinutes: 90,
  },
  {
    id: 'b2',
    courtId: 'p1',
    userId: 'u3',
    userName: 'Sarah Smith',
    date: setMinutes(setHours(today, 14), 0), // Today 2:00 PM
    durationMinutes: 60,
  }
];

export const DemoStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [courts, setCourts] = useState<Court[]>(INITIAL_COURTS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const login = (user: User) => setCurrentUser(user);
  const logout = () => setCurrentUser(null);

  const addCourt = (court: Court) => setCourts((prev) => [...prev, court]);
  const removeCourt = (id: string) => setCourts((prev) => prev.filter((c) => c.id !== id));

  const addBooking = (bookingData: Omit<Booking, 'id'>) => {
    // Simple double booking check
    const newStart = bookingData.date.getTime();
    const newEnd = newStart + bookingData.durationMinutes * 60000;

    const hasOverlap = bookings.some((b) => {
      if (b.courtId !== bookingData.courtId) return false;
      
      const bStart = b.date.getTime();
      const bEnd = bStart + b.durationMinutes * 60000;

      // Check overlap logic
      return (newStart < bEnd && newEnd > bStart);
    });

    if (hasOverlap) return false;

    const newBooking: Booking = {
      ...bookingData,
      id: Math.random().toString(36).substr(2, 9),
    };

    setBookings((prev) => [...prev, newBooking]);
    return true;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <DemoStateContext.Provider
      value={{
        theme,
        toggleTheme,
        currentUser,
        login,
        logout,
        courts,
        addCourt,
        removeCourt,
        bookings,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </DemoStateContext.Provider>
  );
};

export const useDemoState = () => {
  const context = useContext(DemoStateContext);
  if (context === undefined) {
    throw new Error('useDemoState must be used within a DemoStateProvider');
  }
  return context;
};
