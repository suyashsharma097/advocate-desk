import React, { useState } from 'react';
import { CalendarDays, Clock, MessageSquare, Plus, CheckCircle2, ChevronRight, Scale } from 'lucide-react';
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
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Flipkart Filter Buttons Header */}
      <div className="card" style={{ padding: '0.85rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {['All', 'Today', 'Tomorrow', 'ThisWeek'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilterPeriod(tab)}
              className={`btn btn-sm ${filterPeriod === tab ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: '2px', fontSize: '0.75rem' }}
            >
              {tab === 'All' ? 'ALL DATES' : tab === 'Today' ? `TODAY (${todayCount})` : tab === 'Tomorrow' ? `TOMORROW (${tomorrowCount})` : 'THIS WEEK'}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '0.85rem', color: '#878787', fontWeight: 600 }}>
          Showing {filteredHearings.length} court hearing(s)
        </div>
      </div>

      {/* Hearing Item Cards */}
      {filteredHearings.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <CheckCircle2 size={40} style={{ color: '#388E3C', marginBottom: '0.5rem' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#212121', fontWeight: 700 }}>No court hearings for this filter</h3>
          <p style={{ fontSize: '0.85rem', color: '#878787', marginTop: '0.2rem' }}>
            Click "ALL DATES" to view the complete hearing schedule.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredHearings.map(c => {
            const isToday = c.nextHearingDate === todayStr;
            const isTomorrow = c.nextHearingDate === tomorrowStr;

            return (
              <div key={c.id} className="card" style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                borderLeft: isToday ? '5px solid #D32F2F' : (isTomorrow ? '5px solid #FF9F00' : '5px solid #2874F0')
              }}>
                
                {/* Date Display */}
                <div style={{
                  padding: '0.6rem 0.85rem',
                  backgroundColor: isToday ? '#FFEBEE' : '#F1F3F6',
                  border: '1px solid #E0E0E0',
                  borderRadius: '2px',
                  textAlign: 'center',
                  minWidth: '110px'
                }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#2874F0', textTransform: 'uppercase' }}>
                    {new Date(c.nextHearingDate).toLocaleDateString('en-IN', { weekday: 'short' })}
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#212121' }}>
                    {c.nextHearingDate}
                  </div>
                  {isToday && <span className="badge badge-urgent" style={{ fontSize: '0.65rem', marginTop: '0.15rem' }}>TODAY</span>}
                  {isTomorrow && <span className="badge badge-yellow" style={{ fontSize: '0.65rem', marginTop: '0.15rem' }}>TOMORROW</span>}
                </div>

                {/* Case Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
                    <span className="badge badge-blue">{c.caseNo}</span>
                    <span style={{ fontSize: '0.8rem', color: '#878787' }}>Client: <strong style={{ color: '#212121' }}>{c.clientName}</strong></span>
                  </div>

                  <h3 
                    onClick={() => onOpenCaseDetailModal(c)}
                    style={{ fontSize: '1.05rem', fontWeight: 700, color: '#2874F0', cursor: 'pointer' }}
                  >
                    {c.title}
                  </h3>

                  <div style={{ fontSize: '0.825rem', color: '#616161', marginTop: '0.2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <span>🏛️ <strong>{c.courtName}</strong> ({c.benchRoom})</span>
                    <span>⚖️ Purpose: <strong>{c.hearingPurpose || 'Court Hearing'}</strong></span>
                  </div>
                </div>

                {/* Flipkart Style Direct Action Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', minWidth: '160px' }}>
                  <button
                    onClick={() => handleSendWhatsApp(c)}
                    className="btn btn-whatsapp btn-sm"
                    style={{ width: '100%' }}
                  >
                    <MessageSquare size={14} /> WhatsApp Notice
                  </button>

                  <button
                    onClick={() => onOpenHearingOutcomeModal(c)}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', color: '#212121' }}
                  >
                    <Plus size={14} /> Result / Next Date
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
