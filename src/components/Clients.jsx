import React, { useState } from 'react';
import { Users, Search, Plus, MessageSquare, Phone, Mail, MapPin, Briefcase, IndianRupee, Edit, Trash2 } from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function Clients({ 
  clients, 
  cases, 
  profile, 
  templates, 
  onOpenClientModal, 
  onDeleteClient,
  onSelectClientForCaseFilter
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredClients = clients.filter(cl => {
    const matchesSearch = 
      cl.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cl.phone.includes(searchTerm) ||
      (cl.email && cl.email.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = categoryFilter === 'All' || cl.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleSendWhatsApp = (cl) => {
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
      
      {/* Action & Filter Bar */}
      <div className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: '280px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#948377' }} />
            <input
              type="text"
              placeholder="Search clients by name, phone or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="form-select"
            style={{ width: '160px' }}
          >
            <option value="All">All Categories</option>
            <option value="Individual">Individual</option>
            <option value="Corporate">Corporate</option>
          </select>
        </div>

        <button 
          onClick={() => onOpenClientModal()}
          className="btn btn-primary"
        >
          <Plus size={16} /> Add New Client
        </button>
      </div>

      {/* Clients Cards Grid */}
      {filteredClients.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Users size={42} style={{ color: '#948377', marginBottom: '0.75rem' }} />
          <h3 className="font-serif" style={{ fontSize: '1.2rem', color: '#3D2514' }}>No Client Records Found</h3>
          <p style={{ fontSize: '0.85rem', color: '#6B5B52', marginTop: '0.25rem' }}>
            Try adjusting your search criteria or add a new client record.
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {filteredClients.map(cl => {
            const clientCases = cases.filter(c => c.clientId === cl.id);
            const pendingDues = Math.max(0, cl.totalAgreedFee - cl.paidFee);

            return (
              <div key={cl.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  {/* Top Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        backgroundColor: '#F3EFEA',
                        border: '1px solid #E8E1D5',
                        color: '#3D2514',
                        fontWeight: 800,
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {cl.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#3D2514' }}>{cl.name}</h3>
                        <span className="badge badge-brown" style={{ fontSize: '0.7rem', marginTop: '0.2rem' }}>
                          {cl.category} Client
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      <button
                        onClick={() => onOpenClientModal(cl)}
                        className="modal-close"
                        title="Edit Client"
                      >
                        <Edit size={15} />
                      </button>
                      <button
                        onClick={() => onDeleteClient(cl.id)}
                        className="modal-close"
                        title="Delete Client"
                        style={{ color: '#B91C1C' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.825rem', color: '#6B5B52', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Phone size={14} style={{ color: '#8B4513' }} />
                      <span>{cl.phone}</span>
                    </div>
                    {cl.email && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Mail size={14} style={{ color: '#8B4513' }} />
                        <span>{cl.email}</span>
                      </div>
                    )}
                    {cl.address && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={14} style={{ color: '#8B4513' }} />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cl.address}</span>
                      </div>
                    )}
                  </div>

                  {/* Financial & Case Summary Box */}
                  <div style={{
                    padding: '0.85rem 1rem',
                    backgroundColor: '#FAF8F5',
                    borderRadius: '8px',
                    border: '1px solid #E8E1D5',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.5rem',
                    textAlign: 'center',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#6B5B52', textTransform: 'uppercase' }}>Total Agreed</span>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3D2514' }}>
                        ₹{(cl.totalAgreedFee || 0).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#6B5B52', textTransform: 'uppercase' }}>Paid Amount</span>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#047857' }}>
                        ₹{(cl.paidFee || 0).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#6B5B52', textTransform: 'uppercase' }}>Pending Dues</span>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: pendingDues > 0 ? '#B45309' : '#047857' }}>
                        ₹{pendingDues.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid #E8E1D5' }}>
                  <button
                    onClick={() => onSelectClientForCaseFilter(cl)}
                    className="btn btn-secondary btn-sm"
                  >
                    <Briefcase size={14} />
                    <span>View Matters ({clientCases.length})</span>
                  </button>

                  <button
                    onClick={() => handleSendWhatsApp(cl)}
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp Dues</span>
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
