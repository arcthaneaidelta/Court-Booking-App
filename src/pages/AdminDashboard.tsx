import React, { useState } from 'react';
import { useDemoState } from '../store/DemoState';
import type { CourtType } from '../store/DemoState';
import { Plus, Trash2, Users, Calendar, Settings, X } from 'lucide-react';
import { format } from 'date-fns';
import './AdminDashboard.css';

export const AdminDashboard: React.FC = () => {
  const { currentUser, courts, bookings, addCourt, removeCourt, cancelBooking } = useDemoState();
  const [newCourtName, setNewCourtName] = useState('');
  const [newCourtType, setNewCourtType] = useState<CourtType>('Tennis');
  const [showAddModal, setShowAddModal] = useState(false);

  if (currentUser?.role !== 'ADMIN') {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You must be an admin to view this page.</p>
      </div>
    );
  }

  const handleAddCourt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourtName.trim()) return;

    addCourt({
      id: `c_${Math.random().toString(36).substr(2, 9)}`,
      name: newCourtName,
      type: newCourtType
    });

    setNewCourtName('');
    setShowAddModal(false);
  };


  return (
    <div className="admin-page container animate-fade-in">
      <div className="dashboard-header flex justify-between items-center">
        <div>
          <h2>Admin Console</h2>
          <p className="text-secondary">Manage courts and view all platform bookings.</p>
        </div>
        <div className="stats-badges">
          <div className="stat-badge">
            <Calendar size={18} />
            <span>{bookings.length} Total Bookings</span>
          </div>
          <div className="stat-badge">
            <Settings size={18} />
            <span>{courts.length} Active Courts</span>
          </div>
        </div>
      </div>

      <div className="admin-grid">
        {/* Courts Management Section */}
        <section className="admin-section glass-panel">
          <div className="section-header flex justify-between items-center mb-4">
            <h3>Courts Management</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
              <Plus size={18} /> Add Court
            </button>
          </div>

          <div className="courts-list">
            {courts.map(court => (
              <div key={court.id} className="admin-court-item">
                <div className="court-info">
                  <h4>{court.name}</h4>
                  <span className={`badge-sm ${court.type.toLowerCase()}`}>{court.type}</span>
                </div>
                <button 
                  className="btn-icon text-danger" 
                  onClick={() => removeCourt(court.id)}
                  title="Remove Court"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Global Bookings View */}
        <section className="admin-section glass-panel">
          <h3 className="mb-4">All Bookings</h3>
          
          <div className="global-bookings-list">
            {bookings.length === 0 ? (
              <p className="text-secondary">No bookings found in the system.</p>
            ) : (
              bookings.sort((a, b) => a.date.getTime() - b.date.getTime()).map(booking => {
                const court = courts.find(c => c.id === booking.courtId);
                return (
                  <div key={booking.id} className="admin-booking-item">
                    <div className="booking-details">
                      <div className="user-info">
                        <Users size={16} className="text-secondary" />
                        <strong>{booking.userName}</strong>
                      </div>
                      <div className="booking-time-loc text-secondary">
                        {court?.name || 'Deleted Court'} • {format(booking.date, 'MMM d, yyyy HH:mm')} ({booking.durationMinutes}m)
                      </div>
                    </div>
                    <button 
                      className="btn-icon text-danger" 
                      onClick={() => cancelBooking(booking.id)}
                      title="Force Cancel"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>

      {/* Add Court Modal */}
      {showAddModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowAddModal(false)}>
          <div className="modal-content glass-panel animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="modal-header flex justify-between items-center mb-4">
              <h3>Add New Court</h3>
              <button className="btn-icon" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddCourt} className="add-court-form">
              <div className="form-group mb-4">
                <label>Court Name</label>
                <input 
                  type="text" 
                  className="modal-input"
                  value={newCourtName}
                  onChange={(e) => setNewCourtName(e.target.value)}
                  placeholder="e.g. Center Court"
                  required 
                />
              </div>
              
              <div className="form-group mb-8">
                <label>Court Type</label>
                <select 
                  className="modal-input"
                  value={newCourtType} 
                  onChange={(e) => setNewCourtType(e.target.value as CourtType)}
                >
                  <option value="Tennis">Tennis</option>
                  <option value="Padel">Padel</option>
                </select>
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Court</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
