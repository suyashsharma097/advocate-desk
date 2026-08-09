import React, { useState } from 'react';
import { 
  Briefcase, 
  Search, 
  Plus, 
  CalendarDays, 
  MessageSquare, 
  Scale, 
  FileText, 
  User, 
  Edit, 
  Trash2, 
  ChevronRight,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function Cases({ 
  cases, 
  clients, 
  profile, 
  templates, 
  onOpenCaseModal, 
  onDeleteCase,
  onOpenCaseDetailModal,
  onOpenAICaseAnalyzer
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [caseTypeFilter, setCaseTypeFilter] = useState('All');

  const filteredCases = cases.filter(c => {
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.caseNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.courtName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.sections && c.sections.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesType = caseTypeFilter === 'All' || c.caseType === caseTypeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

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
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Filter & Action Controls */}
      <div className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '300px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#948377' }} />
            <input
              type="text"
              placeholder="Search by case no, title, client, court, sections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
            style={{ width: '150px' }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending Judgment">Pending Judgment</option>
            <option value="Disposed">Disposed</option>
          </select>

          <select
            value={caseTypeFilter}
            onChange={(e) => setCaseTypeFilter(e.target.value)}
            className="form-select"
            style={{ width: '170px' }}
          >
            <option value="All">All Case Types</option>
            <option value="Criminal Defense">Criminal Defense</option>
            <option value="Civil Property Suit">Civil Property Suit</option>
            <option value="Commercial Arbitration">Commercial Arbitration</option>
            <option value="Cheque Dishonour (138 NI Act)">Cheque Dishonour (138)</option>
            <option value="Family & Matrimonial">Family & Matrimonial</option>
          </select>
        </div>

        <button 
          onClick={() => onOpenCaseModal()}
          className="btn btn-primary"
        >
          <Plus size={16} /> New Case File
        </button>
      </div>

      {/* Cases List */}
      {filteredCases.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Briefcase size={42} style={{ color: '#948377', marginBottom: '0.75rem' }} />
          <h3 className="font-serif" style={{ fontSize: '1.2rem', color: '#3D2514' }}>No Case Files Found</h3>
          <p style={{ fontSize: '0.85rem', color: '#6B5B52', marginTop: '0.25rem' }}>
            Try adjusting your search criteria or create a new case file.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredCases.map(c => {
            const todayStr = new Date().toISOString().split('T')[0];
            const isToday = c.nextHearingDate === todayStr;

            return (
              <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: isToday ? '4px solid #B91C1C' : '4px solid #8B4513' }}>
                
                {/* Top Row: Case No, Badges, Action Icons */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-brown font-heading" style={{ fontSize: '0.75rem', fontWeight: 800 }}>
                      {c.caseNo}
                    </span>
                    <span className={`badge ${c.status === 'Active' ? 'badge-active' : 'badge-pending'}`}>
                      {c.status}
                    </span>
                    {isToday && <span className="badge badge-urgent">HEARING TODAY</span>}
                    <span style={{ fontSize: '0.78rem', color: '#6B5B52', fontWeight: 600 }}>
                      {c.caseType}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={() => onOpenAICaseAnalyzer(c)}
                      className="btn btn-amber btn-sm"
                      title="Analyze this case with Legal AI"
                    >
                      <Sparkles size={14} /> AI Case Study
                    </button>
                    <button
                      onClick={() => onOpenCaseModal(c)}
                      className="modal-close"
                      title="Edit Case File"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => onDeleteCase(c.id)}
                      className="modal-close"
                      title="Delete Case File"
                      style={{ color: '#B91C1C' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Main Case Title & Court Grid */}
                <div className="grid-3" style={{ alignItems: 'flex-start' }}>
                  
                  {/* Col 1: Title & Client */}
                  <div>
                    <h3 
                      onClick={() => onOpenCaseDetailModal(c)}
                      className="font-serif"
                      style={{ fontSize: '1.2rem', fontWeight: 700, color: '#3D2514', cursor: 'pointer', marginBottom: '0.35rem' }}
                    >
                      {c.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#6B5B52', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <User size={14} style={{ color: '#8B4513' }} /> Client: <strong style={{ color: '#3D2514' }}>{c.clientName}</strong>
                    </p>
                    <p style={{ fontSize: '0.8rem', color: '#8B4513', marginTop: '0.2rem', fontWeight: 600 }}>
                      Stage: {c.stage}
                    </p>
                  </div>

                  {/* Col 2: Court & Opposing Details */}
                  <div style={{ fontSize: '0.825rem', color: '#6B5B52', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <div>🏛️ <strong>{c.courtName}</strong></div>
                    <div style={{ opacity: 0.9 }}>📍 {c.benchRoom}</div>
                    {c.judgeName && <div>👨‍⚖️ Judge: {c.judgeName}</div>}
                    {c.opposingParty && <div style={{ marginTop: '0.2rem' }}>⚔️ vs {c.opposingParty}</div>}
                  </div>

                  {/* Col 3: Next Hearing & Sections */}
                  <div style={{ padding: '0.85rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', border: '1px solid #E8E1D5' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#8B4513', fontWeight: 700, fontSize: '0.825rem', marginBottom: '0.25rem' }}>
                      <CalendarDays size={15} />
                      <span>Next Date: {c.nextHearingDate}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6B5B52', marginBottom: '0.4rem' }}>
                      Purpose: <strong>{c.hearingPurpose || 'Court Proceedings'}</strong>
                    </div>
                    {c.sections && (
                      <div style={{ fontSize: '0.725rem', color: '#3D2514', backgroundColor: '#FFFFFF', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid #E8E1D5', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <BookOpen size={12} style={{ color: '#C8963E' }} />
                        <span>Sec: {c.sections}</span>
                      </div>
                    )}
                  </div>

                </div>

                {/* Footer Bar: View Detail & WhatsApp button */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid #E8E1D5' }}>
                  <button
                    onClick={() => onOpenCaseDetailModal(c)}
                    className="btn btn-secondary btn-sm"
                  >
                    <FileText size={14} /> Full Case File & Notes ({c.timelineNotes?.length || 0})
                  </button>

                  <button
                    onClick={() => handleSendWhatsApp(c)}
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageSquare size={14} /> WhatsApp Date Alert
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
