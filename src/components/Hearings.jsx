import React, { useState } from 'react';
import { CalendarDays, Clock, MessageSquare, Plus, CheckCircle2, ChevronRight } from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function Hearings({ 
  cases, 
  clients, 
  profile, 
  templates, 
  onOpenHearingOutcomeModal,
  onOpenCaseDetailModal 
}) {
  const [filterPeriod, setFilterPeriod] = useState('All');

  const todayStr = new Date().toISOString().split('T')[0];

  const tomorrowObj = new Date();
  tomorrowObj.setDate(tomorrowObj.getDate() + 1);
  const tomorrowStr = tomorrowObj.toISOString().split('T')[0];

  const nextWeekObj = new Date();
  nextWeekObj.setDate(nextWeekObj.getDate() + 7);
  const nextWeekStr = nextWeekObj.toISOString().split('T')[0];

  const sortedCases = [...cases]
    .filter(c => c.nextHearingDate)
    .sort((a, b) => new Date(a.nextHearingDate) - new Date(b.nextHearingDate));

  const filteredHearings = sortedCases.filter(c => {
    if (filterPeriod === 'Today') return c.nextHearingDate === todayStr;
    if (filterPeriod === 'Tomorrow') return c.nextHearingDate === tomorrowStr;
    if (filterPeriod === 'ThisWeek') return c.nextHearingDate >= todayStr && c.nextHearingDate <= nextWeekStr;
    return true;
  });

  const todayCount = cases.filter(c => c.nextHearingDate === todayStr).length;
  const tomorrowCount = cases.filter(c => c.nextHearingDate === tomorrowStr).length;

  const handleSendWhatsApp = (c) => {
    const clientObj = clients.find(cl => cl.id === c.clientId) || { name: c.clientName, phone: '' };
    const text = generateWhatsAppMessage({
      template: templates.hearingReminder,
      client: clientObj,
      caseItem: c,
      profile
    });
    openWhatsApp(clientObj.phone, text);
  };

  return (
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Simple Summary Header */}
      <div className="card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {['All', 'Today', 'Tomorrow', 'ThisWeek'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilterPeriod(tab)}
              className={`btn btn-sm ${filterPeriod === tab ? 'btn-primary' : 'btn-secondary'}`}
            >
              {tab === 'All' ? 'All Upcoming Dates' : tab === 'Today' ? `Today (${todayCount})` : tab === 'Tomorrow' ? `Tomorrow (${tomorrowCount})` : 'This Week'}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '0.85rem', color: '#65564A', fontWeight: 600 }}>
          Showing {filteredHearings.length} hearing date(s)
        </div>
      </div>

      {/* Hearing List */}
      {filteredHearings.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <CheckCircle2 size={40} style={{ color: '#047857', marginBottom: '0.5rem' }} />
          <h3 className="font-serif" style={{ fontSize: '1.2rem', color: '#3D2514' }}>No court hearings for this filter</h3>
          <p style={{ fontSize: '0.85rem', color: '#65564A', marginTop: '0.2rem' }}>
            Click "All Upcoming Dates" to see the complete hearing schedule.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filteredHearings.map(c => {
            const isToday = c.nextHearingDate === todayStr;
            const isTomorrow = c.nextHearingDate === tomorrowStr;

            return (
              <div key={c.id} className="card" style={{
                padding: '1.15rem 1.35rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                borderLeft: isToday ? '5px solid #B91C1C' : (isTomorrow ? '5px solid #C8963E' : '5px solid #8B4513')
              }}>
                
                {/* Date Display */}
                <div style={{
                  padding: '0.65rem 1rem',
                  backgroundColor: isToday ? '#FEF2F2' : '#FAF8F5',
                  border: '1px solid #E6DFD3',
                  borderRadius: '8px',
                  textAlign: 'center',
                  minWidth: '120px'
                }}>
                  <div style={{ fontSize: '0.725rem', fontWeight: 700, color: '#8B4513', textTransform: 'uppercase' }}>
                    {new Date(c.nextHearingDate).toLocaleDateString('en-IN', { weekday: 'short' })}
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#3D2514' }}>
                    {c.nextHearingDate}
                  </div>
                  {isToday && <span className="badge badge-urgent" style={{ fontSize: '0.65rem', marginTop: '0.2rem' }}>TODAY</span>}
                  {isTomorrow && <span className="badge badge-brown" style={{ fontSize: '0.65rem', marginTop: '0.2rem' }}>TOMORROW</span>}
                </div>

                {/* Case Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.15rem' }}>
                    <span className="badge badge-brown">{c.caseNo}</span>
                    <span style={{ fontSize: '0.8rem', color: '#65564A' }}>Client: <strong>{c.clientName}</strong></span>
                  </div>

                  <h3 
                    onClick={() => onOpenCaseDetailModal(c)}
                    className="font-serif"
                    style={{ fontSize: '1.1rem', fontWeight: 700, color: '#3D2514', cursor: 'pointer' }}
                  >
                    {c.title}
                  </h3>

                  <div style={{ fontSize: '0.825rem', color: '#65564A', marginTop: '0.2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <span>🏛️ <strong>{c.courtName}</strong> ({c.benchRoom})</span>
                    <span>⚖️ Purpose: <strong>{c.hearingPurpose || 'Court Hearing'}</strong></span>
                  </div>
                </div>

                {/* Direct Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: '160px' }}>
                  <button
                    onClick={() => handleSendWhatsApp(c)}
                    className="btn btn-whatsapp btn-sm"
                    style={{ width: '100%' }}
                  >
                    <MessageSquare size={14} /> Send WhatsApp Notice
                  </button>

                  <button
                    onClick={() => onOpenHearingOutcomeModal(c)}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                  >
                    <Plus size={14} /> Result & Next Date
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
