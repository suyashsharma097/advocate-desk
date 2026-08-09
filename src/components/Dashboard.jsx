import React from 'react';
import { 
  Briefcase, 
  CalendarDays, 
  IndianRupee, 
  AlertCircle, 
  MessageSquare, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function Dashboard({ 
  cases, 
  clients, 
  payments, 
  profile, 
  templates, 
  setActiveTab,
  onSelectCase,
  onOpenPaymentModal
}) {
  const activeCasesCount = cases.filter(c => c.status === 'Active' || c.status === 'Pending Judgment').length;
  
  const todayStr = new Date().toISOString().split('T')[0];
  const todayHearings = cases.filter(c => c.nextHearingDate === todayStr);

  const totalCollected = payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
  const totalAgreedFees = cases.reduce((acc, c) => acc + (Number(c.totalFee) || 0), 0);
  const totalPendingDues = Math.max(0, totalAgreedFees - totalCollected);

  const clientsWithDues = clients.filter(c => (c.totalAgreedFee - c.paidFee) > 0);

  const handleSendHearingWhatsApp = (c) => {
    const clientObj = clients.find(cl => cl.id === c.clientId) || { name: c.clientName, phone: '' };
    const text = generateWhatsAppMessage({
      template: templates.hearingReminder,
      client: clientObj,
      caseItem: c,
      profile
    });
    openWhatsApp(clientObj.phone, text);
  };

  const handleSendDuesWhatsApp = (cl) => {
    const linkedCase = cases.find(c => c.clientId === cl.id) || {};
    const text = generateWhatsAppMessage({
      template: templates.feeReminder,
      client: cl,
      caseItem: linkedCase,
      profile
    });
    openWhatsApp(cl.phone, text);
  };

  return (
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Clean Greeting Header */}
      <div className="card" style={{ padding: '1.25rem 1.75rem', backgroundColor: '#FFFFFF', borderLeft: '5px solid #3D2514' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#3D2514' }}>
              Namaste, {profile?.name || 'Adv. Gajendra Sharma'}
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#65564A', marginTop: '0.2rem' }}>
              You have <strong style={{ color: '#B91C1C' }}>{todayHearings.length} court hearing(s)</strong> scheduled for today and <strong style={{ color: '#B45309' }}>₹{totalPendingDues.toLocaleString('en-IN')}</strong> in pending client dues.
            </p>
          </div>
          
          <button onClick={() => setActiveTab('hearings')} className="btn btn-amber">
            View Hearing Agenda <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Simple Clean Metrics Row */}
      <div className="grid-4">
        <div className="card" style={{ textAlign: 'center', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#65564A', fontWeight: 700, textTransform: 'uppercase' }}>Hearings Today</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: todayHearings.length > 0 ? '#B91C1C' : '#3D2514', marginTop: '0.2rem' }}>
            {todayHearings.length}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#65564A', fontWeight: 700, textTransform: 'uppercase' }}>Active Matters</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#3D2514', marginTop: '0.2rem' }}>
            {activeCasesCount}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#047857', fontWeight: 700, textTransform: 'uppercase' }}>Fees Collected</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#047857', marginTop: '0.2rem' }}>
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#B45309', fontWeight: 700, textTransform: 'uppercase' }}>Pending Balance</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#B45309', marginTop: '0.2rem' }}>
            ₹{totalPendingDues.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Today's Court Schedule & WhatsApp Action */}
      <div className="grid-2">

        {/* Today's Hearings */}
        <div className="card">
          <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514', marginBottom: '1rem' }}>
            Today's Court Schedule ({todayStr})
          </h3>

          {todayHearings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', border: '1px dashed #E6DFD3' }}>
              <CheckCircle2 size={32} style={{ color: '#047857', marginBottom: '0.4rem' }} />
              <p style={{ fontWeight: 600, color: '#3D2514' }}>No hearings scheduled for today!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {todayHearings.map(c => (
                <div key={c.id} style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FECACA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#B91C1C' }}>HEARING TODAY • {c.caseNo}</div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#3D2514' }}>{c.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#65564A' }}>🏛️ {c.courtName} ({c.benchRoom})</p>
                  </div>

                  <button
                    onClick={() => handleSendHearingWhatsApp(c)}
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageSquare size={14} /> WhatsApp
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Client Fee Dues WhatsApp Action */}
        <div className="card">
          <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514', marginBottom: '1rem' }}>
            Pending Client Dues - 1-Click WhatsApp
          </h3>

          {clientsWithDues.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', border: '1px dashed #E6DFD3' }}>
              <CheckCircle2 size={32} style={{ color: '#047857', marginBottom: '0.4rem' }} />
              <p style={{ fontWeight: 600, color: '#3D2514' }}>All client fee dues are clear!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '300px', overflowY: 'auto' }}>
              {clientsWithDues.map(cl => {
                const dues = cl.totalAgreedFee - cl.paidFee;
                return (
                  <div key={cl.id} style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    backgroundColor: '#FAF8F5',
                    border: '1px solid #E6DFD3',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3D2514' }}>{cl.name}</h4>
                      <p style={{ fontSize: '0.78rem', color: '#B45309', fontWeight: 700 }}>
                        Pending Dues: ₹{dues.toLocaleString('en-IN')}
                      </p>
                    </div>

                    <button
                      onClick={() => handleSendDuesWhatsApp(cl)}
                      className="btn btn-whatsapp btn-sm"
                    >
                      <MessageSquare size={14} /> Notify Dues
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
