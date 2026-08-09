import React, { useState } from 'react';
import { X, Plus, CalendarDays, IndianRupee, Printer, CheckCircle2, User, Briefcase, FileText, Scale } from 'lucide-react';

/* 1. Add / Edit Client Modal */
export function ClientModal({ isOpen, onClose, onSave, editingClient }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState(editingClient || {
    id: `CL-${Date.now().toString().slice(-4)}`,
    name: '',
    phone: '',
    email: '',
    address: '',
    category: 'Individual',
    totalAgreedFee: '',
    paidFee: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      totalAgreedFee: Number(formData.totalAgreedFee) || 0,
      paidFee: Number(formData.paidFee) || 0
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">{editingClient ? 'Edit Client Record' : 'Add New Client Record'}</h3>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Client Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Ramesh Verma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">WhatsApp Mobile Number *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. +919823011223"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  placeholder="client@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="form-select"
                >
                  <option value="Individual">Individual</option>
                  <option value="Corporate">Corporate</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Residential / Chamber Address</label>
              <input
                type="text"
                placeholder="Full address details"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Total Agreed Professional Fee (₹)</label>
                <input
                  type="number"
                  placeholder="65000"
                  value={formData.totalAgreedFee}
                  onChange={(e) => setFormData({ ...formData, totalAgreedFee: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Paid Amount to Date (₹)</label>
                <input
                  type="number"
                  placeholder="40000"
                  value={formData.paidFee}
                  onChange={(e) => setFormData({ ...formData, paidFee: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Client Notes</label>
              <textarea
                placeholder="Key details or remarks about client"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="form-textarea"
                rows={2}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Save Client Record</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 2. Add / Edit Case Modal */
export function CaseModal({ isOpen, onClose, onSave, editingCase, clients }) {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState(editingCase || {
    id: `CS-2026-${Date.now().toString().slice(-4)}`,
    caseNo: '',
    title: '',
    clientId: clients[0]?.id || '',
    clientName: clients[0]?.name || '',
    caseType: 'Criminal Defense',
    courtName: 'District & Sessions Court',
    benchRoom: 'Courtroom No. 5',
    judgeName: '',
    opposingParty: '',
    opposingCounsel: '',
    sections: '',
    status: 'Active',
    stage: 'Framing of Charges',
    nextHearingDate: todayStr,
    hearingPurpose: 'Hearing & Arguments',
    totalFee: '',
    paidAmount: '',
    factsSummary: '',
    timelineNotes: []
  });

  const handleClientChange = (clientId) => {
    const cl = clients.find(c => c.id === clientId);
    setFormData({
      ...formData,
      clientId,
      clientName: cl ? cl.name : ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      totalFee: Number(formData.totalFee) || 0,
      paidAmount: Number(formData.paidAmount) || 0
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ maxWidth: '750px' }}>
        <div className="modal-header">
          <h3 className="modal-title">{editingCase ? 'Edit Case File' : 'Create New Case File'}</h3>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Case Number / Filing ID *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. CRL/2026/894"
                  value={formData.caseNo}
                  onChange={(e) => setFormData({ ...formData, caseNo: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Client *</label>
                <select
                  value={formData.clientId}
                  onChange={(e) => handleClientChange(e.target.value)}
                  className="form-select"
                >
                  {clients.map(cl => (
                    <option key={cl.id} value={cl.id}>{cl.name} ({cl.phone})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Case Title / Cause Header *</label>
              <input
                required
                type="text"
                placeholder="e.g. State of Maharashtra vs Vikram Malhotra"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Case Type</label>
                <select
                  value={formData.caseType}
                  onChange={(e) => setFormData({ ...formData, caseType: e.target.value })}
                  className="form-select"
                >
                  <option value="Criminal Defense">Criminal Defense</option>
                  <option value="Civil Property Suit">Civil Property Suit</option>
                  <option value="Commercial Arbitration">Commercial Arbitration</option>
                  <option value="Cheque Dishonour (138 NI Act)">Cheque Dishonour (138 NI Act)</option>
                  <option value="Family & Matrimonial">Family & Matrimonial</option>
                  <option value="Writ Petition / Constitutional">Writ Petition / Constitutional</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Court & Forum Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. High Court of Judicature / District Court"
                  value={formData.courtName}
                  onChange={(e) => setFormData({ ...formData, courtName: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Bench / Room No</label>
                <input
                  type="text"
                  placeholder="Courtroom No. 5"
                  value={formData.benchRoom}
                  onChange={(e) => setFormData({ ...formData, benchRoom: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Presiding Judge</label>
                <input
                  type="text"
                  placeholder="Hon'ble Judge A.K. Joshi"
                  value={formData.judgeName}
                  onChange={(e) => setFormData({ ...formData, judgeName: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Opposing Party</label>
                <input
                  type="text"
                  placeholder="Opposing party name"
                  value={formData.opposingParty}
                  onChange={(e) => setFormData({ ...formData, opposingParty: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Applied Legal Sections / Acts</label>
                <input
                  type="text"
                  placeholder="IPC Sec 420, Sec 468"
                  value={formData.sections}
                  onChange={(e) => setFormData({ ...formData, sections: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Current Case Stage</label>
                <input
                  type="text"
                  placeholder="Framing of Charges / Evidence"
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Next Hearing Date *</label>
                <input
                  required
                  type="date"
                  value={formData.nextHearingDate}
                  onChange={(e) => setFormData({ ...formData, nextHearingDate: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Next Hearing Purpose</label>
                <input
                  type="text"
                  placeholder="Arguments on Charge Framing"
                  value={formData.hearingPurpose}
                  onChange={(e) => setFormData({ ...formData, hearingPurpose: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Case Agreed Fee (₹)</label>
                <input
                  type="number"
                  placeholder="85000"
                  value={formData.totalFee}
                  onChange={(e) => setFormData({ ...formData, totalFee: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Paid Fee to Date (₹)</label>
                <input
                  type="number"
                  placeholder="35000"
                  value={formData.paidAmount}
                  onChange={(e) => setFormData({ ...formData, paidAmount: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Brief Case Summary / Facts</label>
              <textarea
                placeholder="Key facts and background of the matter"
                value={formData.factsSummary}
                onChange={(e) => setFormData({ ...formData, factsSummary: e.target.value })}
                className="form-textarea"
                rows={3}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Save Case File</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 3. Record Fee Payment Modal */
export function PaymentModal({ isOpen, onClose, onSave, clients, cases }) {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    id: `PAY-${Date.now().toString().slice(-4)}`,
    clientId: clients[0]?.id || '',
    clientName: clients[0]?.name || '',
    caseId: cases[0]?.id || '',
    caseNo: cases[0]?.caseNo || '',
    amount: '',
    paymentDate: todayStr,
    paymentMode: 'UPI',
    receiptNo: `REC-2026-${Math.floor(100 + Math.random() * 900)}`,
    notes: 'Professional fee payment.'
  });

  const handleClientChange = (clientId) => {
    const cl = clients.find(c => c.id === clientId);
    const clientCases = cases.filter(c => c.clientId === clientId);
    setFormData({
      ...formData,
      clientId,
      clientName: cl ? cl.name : '',
      caseId: clientCases[0]?.id || '',
      caseNo: clientCases[0]?.caseNo || ''
    });
  };

  const handleCaseChange = (caseId) => {
    const cs = cases.find(c => c.id === caseId);
    setFormData({
      ...formData,
      caseId,
      caseNo: cs ? cs.caseNo : ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      amount: Number(formData.amount) || 0
    });
    onClose();
  };

  const selectedClientCases = cases.filter(c => c.clientId === formData.clientId);

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Record Client Fee Payment</h3>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Client *</label>
                <select
                  value={formData.clientId}
                  onChange={(e) => handleClientChange(e.target.value)}
                  className="form-select"
                >
                  {clients.map(cl => (
                    <option key={cl.id} value={cl.id}>{cl.name} ({cl.phone})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Linked Case File</label>
                <select
                  value={formData.caseId}
                  onChange={(e) => handleCaseChange(e.target.value)}
                  className="form-select"
                >
                  {selectedClientCases.map(c => (
                    <option key={c.id} value={c.id}>{c.caseNo} - {c.title}</option>
                  ))}
                  <option value="">General Retainer / Unlinked</option>
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Amount Received (₹) *</label>
                <input
                  required
                  type="number"
                  placeholder="25000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Date *</label>
                <input
                  required
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Payment Mode</label>
                <select
                  value={formData.paymentMode}
                  onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                  className="form-select"
                >
                  <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                  <option value="Bank Transfer (NEFT)">Bank Transfer (NEFT / IMPS)</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Receipt Number</label>
                <input
                  type="text"
                  value={formData.receiptNo}
                  onChange={(e) => setFormData({ ...formData, receiptNo: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Payment Notes / Transaction Ref</label>
              <textarea
                placeholder="Transaction ID or notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="form-textarea"
                rows={2}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-amber">Record Payment & Generate Receipt</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 4. Hearing Outcome & Next Date Modal */
export function HearingOutcomeModal({ isOpen, onClose, onSave, caseItem }) {
  if (!isOpen || !caseItem) return null;

  const [outcomeNote, setOutcomeNote] = useState('');
  const [nextDate, setNextDate] = useState(caseItem.nextHearingDate || '');
  const [nextPurpose, setNextPurpose] = useState('');
  const [newStage, setNewStage] = useState(caseItem.stage || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      caseId: caseItem.id,
      outcomeNote,
      nextDate,
      nextPurpose,
      newStage
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Record Hearing Result & Set Next Date</h3>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div style={{ padding: '0.85rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', border: '1px solid #E8E1D5', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8B4513' }}>{caseItem.caseNo}</div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#3D2514' }}>{caseItem.title}</h4>
              <p style={{ fontSize: '0.8rem', color: '#6B5B52' }}>🏛️ {caseItem.courtName}</p>
            </div>

            <div className="form-group">
              <label className="form-label">Today's Court Proceedings / Hearing Outcome *</label>
              <textarea
                required
                placeholder="e.g. Counsel argued on bail application. Judge requested police reply."
                value={outcomeNote}
                onChange={(e) => setOutcomeNote(e.target.value)}
                className="form-textarea"
                rows={3}
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">New Case Stage</label>
                <input
                  type="text"
                  placeholder="e.g. Reply Filing / Prosecution Evidence"
                  value={newStage}
                  onChange={(e) => setNewStage(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Set Next Court Hearing Date *</label>
                <input
                  required
                  type="date"
                  value={nextDate}
                  onChange={(e) => setNextDate(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Purpose for Next Hearing</label>
              <input
                type="text"
                placeholder="e.g. Filing of Police Reply & Bail Order"
                value={nextPurpose}
                onChange={(e) => setNextPurpose(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Save Hearing Result</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 5. Full Case Detail Modal */
export function CaseDetailModal({ isOpen, onClose, caseItem, client }) {
  if (!isOpen || !caseItem) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <div>
            <span className="badge badge-brown font-heading">{caseItem.caseNo}</span>
            <h3 className="modal-title" style={{ marginTop: '0.2rem' }}>{caseItem.title}</h3>
          </div>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Court & Client Quick Grid */}
          <div className="grid-2" style={{ padding: '1rem', backgroundColor: '#FAF8F5', borderRadius: '10px', border: '1px solid #E8E1D5' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#6B5B52', textTransform: 'uppercase', fontWeight: 700 }}>Client Information</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#3D2514', marginTop: '0.15rem' }}>{caseItem.clientName}</div>
              <div style={{ fontSize: '0.8rem', color: '#6B5B52' }}>Phone: {client?.phone || 'N/A'}</div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: '#6B5B52', textTransform: 'uppercase', fontWeight: 700 }}>Court Details</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#3D2514', marginTop: '0.15rem' }}>{caseItem.courtName}</div>
              <div style={{ fontSize: '0.8rem', color: '#6B5B52' }}>{caseItem.benchRoom}</div>
            </div>
          </div>

          {/* Details Table */}
          <div className="grid-3" style={{ fontSize: '0.85rem' }}>
            <div>
              <span style={{ color: '#6B5B52', fontSize: '0.75rem', textTransform: 'uppercase' }}>Presiding Judge:</span>
              <div style={{ fontWeight: 700, color: '#3D2514' }}>{caseItem.judgeName || 'N/A'}</div>
            </div>

            <div>
              <span style={{ color: '#6B5B52', fontSize: '0.75rem', textTransform: 'uppercase' }}>Opposing Party & Counsel:</span>
              <div style={{ fontWeight: 700, color: '#3D2514' }}>{caseItem.opposingParty || 'N/A'}</div>
              <div style={{ fontSize: '0.78rem', color: '#6B5B52' }}>Counsel: {caseItem.opposingCounsel || 'N/A'}</div>
            </div>

            <div>
              <span style={{ color: '#6B5B52', fontSize: '0.75rem', textTransform: 'uppercase' }}>Applied Sections:</span>
              <div style={{ fontWeight: 700, color: '#8B4513' }}>{caseItem.sections || 'N/A'}</div>
            </div>
          </div>

          {/* Facts Summary */}
          <div>
            <h4 className="font-serif" style={{ fontSize: '1rem', fontWeight: 700, color: '#3D2514', marginBottom: '0.35rem' }}>
              Brief Case Facts & Summary
            </h4>
            <p style={{ fontSize: '0.875rem', color: '#6B5B52', lineHeight: 1.6, backgroundColor: '#FFFFFF', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E8E1D5' }}>
              {caseItem.factsSummary || 'No case facts recorded yet.'}
            </p>
          </div>

          {/* Timeline & Progress Notes */}
          <div>
            <h4 className="font-serif" style={{ fontSize: '1rem', fontWeight: 700, color: '#3D2514', marginBottom: '0.5rem' }}>
              Hearing Proceedings & Timeline Logs
            </h4>
            {(!caseItem.timelineNotes || caseItem.timelineNotes.length === 0) ? (
              <p style={{ fontSize: '0.825rem', color: '#6B5B52' }}>No progress notes logged yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {caseItem.timelineNotes.map((note, idx) => (
                  <div key={idx} style={{ padding: '0.75rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', borderLeft: '3px solid #8B4513', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 700, color: '#8B4513', marginRight: '0.5rem' }}>{note.date}:</span>
                    <span style={{ color: '#3D2514' }}>{note.note}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-secondary">Close Case File</button>
        </div>
      </div>
    </div>
  );
}

/* 6. Printable Fee Receipt Modal */
export function ReceiptModal({ isOpen, onClose, payment, profile }) {
  if (!isOpen || !payment) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h3 className="modal-title">Fee Payment Receipt</h3>
          <button onClick={onClose} className="modal-close"><X size={20} /></button>
        </div>

        <div className="modal-body">
          <div style={{
            padding: '2rem',
            backgroundColor: '#FFFFFF',
            border: '2px dashed #C4B5A5',
            borderRadius: '12px',
            fontFamily: 'serif'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #E8E1D5', paddingBottom: '1rem' }}>
              <h2 className="font-heading" style={{ fontSize: '1.4rem', color: '#3D2514', fontWeight: 800 }}>
                {profile?.name || 'ADVOCATE OFFICE'}
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#6B5B52', fontFamily: 'sans-serif' }}>{profile?.title}</p>
              <p style={{ fontSize: '0.75rem', color: '#6B5B52', fontFamily: 'sans-serif' }}>Enr No: {profile?.barEnrollment}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '1.25rem', fontFamily: 'sans-serif' }}>
              <div>Receipt No: <strong>{payment.receiptNo}</strong></div>
              <div>Date: <strong>{payment.paymentDate}</strong></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', marginBottom: '1.5rem', fontFamily: 'sans-serif' }}>
              <div>Received with thanks from: <strong style={{ color: '#3D2514' }}>{payment.clientName}</strong></div>
              <div>Case / Matter File: <strong>{payment.caseNo || 'General Retainer'}</strong></div>
              <div>Payment Mode: <strong>{payment.paymentMode}</strong></div>
              <div>Remarks: <i>{payment.notes || 'Professional Fee'}</i></div>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: '#FAF8F5',
              borderRadius: '8px',
              border: '1px solid #E8E1D5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: 'sans-serif'
            }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3D2514' }}>AMOUNT RECEIVED:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#047857' }}>
                ₹{Number(payment.amount).toLocaleString('en-IN')}
              </span>
            </div>

            <div style={{ textAlign: 'right', marginTop: '2rem', paddingTop: '1rem', fontFamily: 'sans-serif' }}>
              <p style={{ fontSize: '0.8rem', color: '#6B5B52' }}>Authorized Signatory</p>
              <p style={{ fontWeight: 700, color: '#3D2514', marginTop: '0.2rem' }}>{profile?.name}</p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={() => window.print()} className="btn btn-secondary">
            <Printer size={15} /> Print Receipt
          </button>
          <button onClick={onClose} className="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  );
}
