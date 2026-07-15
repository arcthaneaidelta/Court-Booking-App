import React, { useState } from 'react';
import { useDemoState } from '../store/DemoState';
import type { CourtType } from '../store/DemoState';
import { Calendar as CalendarIcon, Clock, MapPin, X, Check, AlertCircle, Users, Edit3 } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';
import './BookingDashboard.css';

interface BookingModalData {
  courtId: string;
  timeString: string;
}

export const BookingDashboard: React.FC = () => {
  const { currentUser, courts, bookings, addBooking, cancelBooking } = useDemoState();
  
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedCourtType, setSelectedCourtType] = useState<CourtType | 'ALL'>('ALL');
  const [selectedDuration, setSelectedDuration] = useState<number>(60);
  
  const [bookingModal, setBookingModal] = useState<BookingModalData | null>(null);
  const [guestNames, setGuestNames] = useState('');
  const [matchNotes, setMatchNotes] = useState('');
  
  const [isConfirming, setIsConfirming] = useState(false);
  const [showSuccessAnim, setShowSuccessAnim] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Generate next 7 days for selection
  const days = Array.from({ length: 7 }).map((_, i) => addDays(startOfToday(), i));

  // Filter courts
  const filteredCourts = courts.filter(c => selectedCourtType === 'ALL' || c.type === selectedCourtType);

  // My bookings
  const myBookings = bookings.filter(b => b.userId === currentUser?.id).sort((a, b) => a.date.getTime() - b.date.getTime());

  // Time slots (08:00 to 22:00)
  const generateTimeSlots = () => {
    const slots = [];
    for (let i = 8; i < 22; i++) {
      slots.push(`${i.toString().padStart(2, '0')}:00`);
      slots.push(`${i.toString().padStart(2, '0')}:30`);
    }
    return slots;
  };
  const timeSlots = generateTimeSlots();

  const handleSlotClick = (courtId: string, timeString: string) => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const bookingDate = new Date(selectedDate);
    bookingDate.setHours(hours, minutes, 0, 0);

    if (bookingDate.getTime() < new Date().getTime()) {
      setBookingError("Cannot book slots in the past.");
      setTimeout(() => setBookingError(null), 3000);
      return;
    }
    
    // Open Modal
    setBookingModal({ courtId, timeString });
    setGuestNames('');
    setMatchNotes('');
    setBookingError(null);
  };

  const confirmBooking = () => {
    if (!currentUser || !bookingModal) return;
    
    setIsConfirming(true);

    // Simulate network delay for premium feel
    setTimeout(() => {
      const [hours, minutes] = bookingModal.timeString.split(':').map(Number);
      const bookingDate = new Date(selectedDate);
      bookingDate.setHours(hours, minutes, 0, 0);

      const success = addBooking({
        courtId: bookingModal.courtId,
        userId: currentUser.id,
        userName: currentUser.name,
        date: bookingDate,
        durationMinutes: selectedDuration
      });

      if (success) {
        setShowSuccessAnim(true);
        setTimeout(() => {
          setShowSuccessAnim(false);
          setBookingModal(null);
          setIsConfirming(false);
        }, 2000);
      } else {
        setIsConfirming(false);
        setBookingError("This time slot overlaps with an existing booking.");
      }
    }, 800);
  };

  const isSlotBooked = (courtId: string, timeString: string) => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const slotDate = new Date(selectedDate);
    slotDate.setHours(hours, minutes, 0, 0);
    const slotTime = slotDate.getTime();

    return bookings.some(b => {
      if (b.courtId !== courtId) return false;
      const bStart = b.date.getTime();
      const bEnd = bStart + b.durationMinutes * 60000;
      return (slotTime >= bStart && slotTime < bEnd);
    });
  };

  const getCourtImage = (type: CourtType) => {
    return type === 'Tennis' ? '/tennis_court.png' : '/padel_court.png';
  };

  return (
    <div className="dashboard-page container animate-fade-in">
      
      <div className="dashboard-header stagger-1">
        <div>
          <h2>Court Dashboard</h2>
          <p className="text-secondary">Select a date and time to reserve your court.</p>
        </div>
      </div>

      {bookingError && !bookingModal && (
        <div className="alert alert-error animate-slide-up">
          <AlertCircle size={20} />
          <span>{bookingError}</span>
        </div>
      )}

      <div className="dashboard-grid">
        {/* Main Calendar View */}
        <div className="main-content-area stagger-2">
          <div className="glass-panel filters-panel">
            <div className="date-selector">
              {days.map((day, idx) => (
                <button 
                  key={idx}
                  className={`date-btn ${isSameDay(day, selectedDate) ? 'active' : ''}`}
                  onClick={() => setSelectedDate(day)}
                >
                  <span className="date-day">{format(day, 'EEE')}</span>
                  <span className="date-num">{format(day, 'd')}</span>
                </button>
              ))}
            </div>

            <div className="divider"></div>

            <div className="filter-controls">
              <div className="control-group">
                <label>Court Type</label>
                <div className="segmented-control">
                  <button className={selectedCourtType === 'ALL' ? 'active' : ''} onClick={() => setSelectedCourtType('ALL')}>All</button>
                  <button className={selectedCourtType === 'Tennis' ? 'active' : ''} onClick={() => setSelectedCourtType('Tennis')}>Tennis</button>
                  <button className={selectedCourtType === 'Padel' ? 'active' : ''} onClick={() => setSelectedCourtType('Padel')}>Padel</button>
                </div>
              </div>
              
              <div className="control-group">
                <label>Match Duration</label>
                <div className="segmented-control">
                  <button className={selectedDuration === 60 ? 'active' : ''} onClick={() => setSelectedDuration(60)}>1 Hour</button>
                  <button className={selectedDuration === 90 ? 'active' : ''} onClick={() => setSelectedDuration(90)}>1.5 Hours</button>
                  <button className={selectedDuration === 120 ? 'active' : ''} onClick={() => setSelectedDuration(120)}>2 Hours</button>
                </div>
              </div>
            </div>
          </div>

          {/* Courts Availability Grid */}
          <div className="courts-grid stagger-3">
            {filteredCourts.map(court => (
              <div key={court.id} className="court-card glass-panel">
                <div className="court-visual" style={{ backgroundImage: `url(${getCourtImage(court.type)})` }}>
                  <div className="court-visual-overlay">
                    <span className={`badge-premium ${court.type.toLowerCase()}`}>{court.type}</span>
                  </div>
                </div>
                
                <div className="court-content">
                  <div className="court-title">
                    <MapPin size={18} className="text-secondary" />
                    <h3>{court.name}</h3>
                  </div>
                  
                  <div className="time-slots-container">
                    {timeSlots.map(time => {
                      const booked = isSlotBooked(court.id, time);
                      return (
                        <button 
                          key={time}
                          className={`time-slot ${booked ? 'booked' : 'available'}`}
                          disabled={booked}
                          onClick={() => handleSlotClick(court.id, time)}
                          title={booked ? 'Occupied' : `Book for ${selectedDuration} min`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar - My Bookings */}
        <div className="sidebar stagger-4">
          <div className="glass-panel my-bookings">
            <h3 className="sidebar-title">My Bookings</h3>
            
            {myBookings.length === 0 ? (
              <div className="empty-state">
                <CalendarIcon size={40} className="text-secondary opacity-50" />
                <p>No upcoming bookings.</p>
              </div>
            ) : (
              <div className="bookings-list">
                {myBookings.map(booking => {
                  const court = courts.find(c => c.id === booking.courtId);
                  return (
                    <div key={booking.id} className="booking-item">
                      <div className="booking-visual" style={{ backgroundImage: `url(${getCourtImage(court?.type || 'Tennis')})` }}></div>
                      <div className="booking-info">
                        <h4>{court?.name || 'Unknown Court'}</h4>
                        <div className="booking-meta">
                          <span className="flex items-center gap-1 text-secondary">
                            <CalendarIcon size={12} /> {format(booking.date, 'MMM d, yyyy')}
                          </span>
                          <span className="flex items-center gap-1 text-secondary">
                            <Clock size={12} /> {format(booking.date, 'HH:mm')} ({booking.durationMinutes}m)
                          </span>
                        </div>
                      </div>
                      <button 
                        className="btn-cancel" 
                        onClick={() => cancelBooking(booking.id)}
                        title="Cancel Booking"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Premium Booking Modal */}
      {bookingModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => !isConfirming && setBookingModal(null)}>
          <div className="booking-modal-content glass-panel animate-slide-up" onClick={e => e.stopPropagation()}>
            {showSuccessAnim ? (
              <div className="success-anim-container">
                <div className="success-circle">
                  <Check size={48} color="white" />
                </div>
                <h3>Booking Confirmed!</h3>
                <p className="text-secondary">Your court is successfully reserved.</p>
              </div>
            ) : (
              <>
                <div className="modal-header">
                  <h3>Confirm Reservation</h3>
                  <button className="btn-icon" onClick={() => setBookingModal(null)} disabled={isConfirming}>
                    <X size={20} />
                  </button>
                </div>

                {bookingError && (
                  <div className="alert alert-error mb-4">
                    <AlertCircle size={16} /> {bookingError}
                  </div>
                )}

                <div className="reservation-summary">
                  <div className="summary-row">
                    <MapPin className="text-primary" size={20} />
                    <div>
                      <p className="summary-label">Court</p>
                      <p className="summary-val">{courts.find(c => c.id === bookingModal.courtId)?.name}</p>
                    </div>
                  </div>
                  <div className="summary-row">
                    <CalendarIcon className="text-primary" size={20} />
                    <div>
                      <p className="summary-label">Date & Time</p>
                      <p className="summary-val">{format(selectedDate, 'MMMM d, yyyy')} at {bookingModal.timeString}</p>
                    </div>
                  </div>
                  <div className="summary-row">
                    <Clock className="text-primary" size={20} />
                    <div>
                      <p className="summary-label">Duration</p>
                      <p className="summary-val">{selectedDuration} minutes</p>
                    </div>
                  </div>
                </div>

                <div className="reservation-extras">
                  <div className="form-group mb-4">
                    <label className="flex items-center gap-2"><Users size={16} /> Guest Names (Optional)</label>
                    <input 
                      type="text" 
                      className="modal-input" 
                      placeholder="e.g. Michael & Sarah" 
                      value={guestNames}
                      onChange={e => setGuestNames(e.target.value)}
                      disabled={isConfirming}
                    />
                  </div>
                  <div className="form-group mb-4">
                    <label className="flex items-center gap-2"><Edit3 size={16} /> Match Notes (Optional)</label>
                    <textarea 
                      className="modal-input" 
                      placeholder="Need rental rackets..." 
                      rows={2}
                      value={matchNotes}
                      onChange={e => setMatchNotes(e.target.value)}
                      disabled={isConfirming}
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setBookingModal(null)} disabled={isConfirming}>
                    Cancel
                  </button>
                  <button className={`btn btn-primary ${isConfirming ? 'loading' : ''}`} onClick={confirmBooking} disabled={isConfirming}>
                    {isConfirming ? 'Confirming...' : 'Confirm Booking'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
