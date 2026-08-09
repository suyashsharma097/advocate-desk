import React, { useState } from 'react';
import { IndianRupee, Search, Plus, MessageSquare, Receipt, ArrowUpRight, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function Fees({ 
  payments, 
  clients, 
  cases, 
  profile, 
  templates, 
  onOpenPaymentModal,
  onViewReceipt 
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const totalAgreed = clients.reduce((acc, cl) => acc + (Number(cl.totalAgreedFee) || 0), 0);
  const totalCollected = payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
  const totalPendingDues = Math.max(0, totalAgreed - totalCollected);

  const filteredPayments = payments.filter(p => 
    p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.receiptNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.caseNo && p.caseNo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
      
      {/* Financial Analytics Grid */}
      <div className="grid-3">
        <div className="card" style={{ borderLeft: '4px solid #8B4513' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6B5B52', textTransform: 'uppercase' }}>Total Professional Fees Agreed</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#3D2514', marginTop: '0.35rem' }}>
            ₹{totalAgreed.toLocaleString('en-IN')}
          </div>
          <p style={{ fontSize: '0.78rem', color: '#6B5B52', marginTop: '0.2rem' }}>Across all active client retainers</p>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #047857' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#047857', textTransform: 'uppercase' }}>Total Fees Collected</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#047857', marginTop: '0.35rem' }}>
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
          <p style={{ fontSize: '0.78rem', color: '#6B5B52', marginTop: '0.2rem' }}>{payments.length} payment transaction receipts logged</p>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #B45309' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#B45309', textTransform: 'uppercase' }}>Pending Balance Dues</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#B45309', marginTop: '0.35rem' }}>
            ₹{totalPendingDues.toLocaleString('en-IN')}
          </div>
          <p style={{ fontSize: '0.78rem', color: '#6B5B52', marginTop: '0.2rem' }}>Outstanding payment balance from clients</p>
        </div>
      </div>

      {/* Action & Search Bar */}
      <div className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '320px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#948377' }} />
          <input
            type="text"
            placeholder="Search receipts by client, receipt no..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.4rem' }}
          />
        </div>

        <button 
          onClick={() => onOpenPaymentModal()}
          className="btn btn-amber"
        >
          <Plus size={16} /> Record Fee Payment
        </button>
      </div>

      {/* Payment Transactions Table */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E8E1D5', backgroundColor: '#FDFBF7' }}>
          <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514' }}>
            Payment History & Receipt Logs
          </h3>
        </div>

        {filteredPayments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <Receipt size={42} style={{ color: '#948377', marginBottom: '0.75rem' }} />
            <h4 style={{ fontSize: '1.1rem', color: '#3D2514' }}>No Payment Logs Found</h4>
          </div>
        ) : (
          <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Receipt No</th>
                  <th>Date</th>
                  <th>Client Name</th>
                  <th>Case No</th>
                  <th>Amount Paid</th>
                  <th>Payment Mode</th>
                  <th>Notes</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map(p => (
                  <tr key={p.id}>
                    <td>
                      <span className="badge badge-brown font-heading" style={{ fontSize: '0.75rem' }}>
                        {p.receiptNo}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{p.paymentDate}</td>
                    <td style={{ fontWeight: 700, color: '#3D2514' }}>{p.clientName}</td>
                    <td style={{ color: '#6B5B52' }}>{p.caseNo || 'General Retainer'}</td>
                    <td>
                      <strong style={{ color: '#047857', fontSize: '0.95rem' }}>
                        ₹{Number(p.amount).toLocaleString('en-IN')}
                      </strong>
                    </td>
                    <td>
                      <span className="badge" style={{ backgroundColor: '#F3EFEA', color: '#3D2514', border: '1px solid #E8E1D5' }}>
                        {p.paymentMode}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: '#6B5B52', maxWidth: '200px' }}>
                      {p.notes || '-'}
                    </td>
                    <td>
                      <button
                        onClick={() => onViewReceipt(p)}
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '0.75rem' }}
                      >
                        <FileText size={13} /> View Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Clients Pending Balance Quick WhatsApp Trigger Box */}
      <div className="card">
        <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514', marginBottom: '1rem' }}>
          Clients with Outstanding Fee Dues
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {clients.filter(cl => (cl.totalAgreedFee - cl.paidFee) > 0).map(cl => {
            const dues = cl.totalAgreedFee - cl.paidFee;
            return (
              <div key={cl.id} style={{
                padding: '0.85rem 1.25rem',
                borderRadius: '8px',
                backgroundColor: '#FAF8F5',
                border: '1px solid #E8E1D5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#3D2514' }}>{cl.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: '#6B5B52' }}>Phone: {cl.phone}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.7rem', color: '#6B5B52', textTransform: 'uppercase' }}>Pending Balance</span>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#B45309' }}>
                      ₹{dues.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <button
                    onClick={() => handleSendDuesWhatsApp(cl)}
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageSquare size={14} /> Send WhatsApp Fee Notice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
