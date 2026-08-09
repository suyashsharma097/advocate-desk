import React from 'react';
import { Search, Plus, MessageSquare } from 'lucide-react';

export default function Header({ 
  searchQuery, 
  setSearchQuery, 
  activeTab, 
  onOpenPaymentModal, 
  onOpenWhatsAppHub,
  todayHearingsCount
}) {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'hearings': return { title: 'Next Case Dates & Schedule', subtitle: 'View upcoming court dates & send WhatsApp reminders' };
      case 'cases': return { title: 'Case Files & Details', subtitle: 'Search case files, court names, judges & legal sections' };
      case 'clients': return { title: 'Client Records & Fee Status', subtitle: 'Client contacts, total agreed fees & pending dues' };
      case 'fees': return { title: 'Fee Payment Logs', subtitle: 'Track fee collections & printable receipts' };
      case 'whatsapp': return { title: 'WhatsApp Message Center', subtitle: 'Custom WhatsApp templates for hearing dates & fee dues' };
      case 'ai': return { title: 'AI Legal Assistant', subtitle: 'Study case facts & get strategy suggestions' };
      default: return { title: 'Advocate Work Assistant', subtitle: 'Simple & Quick Legal Workspace' };
    }
  };

  const { title, subtitle } = getTabTitle();

  return (
    <header style={{
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E6DFD3',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem'
    }}>
      <div>
        <h2 className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#3D2514' }}>
          {title}
        </h2>
        <p style={{ fontSize: '0.8rem', color: '#65564A' }}>
          {subtitle}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Search Bar */}
        <div style={{ position: 'relative', width: '250px' }}>
          <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#96877B' }} />
          <input
            type="text"
            placeholder="Search case no, client, court..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.2rem', height: '36px', fontSize: '0.85rem' }}
          />
        </div>

        {/* WhatsApp Message Templates button */}
        <button
          onClick={onOpenWhatsAppHub}
          className="btn btn-secondary btn-sm"
          style={{ height: '36px' }}
        >
          <MessageSquare size={15} style={{ color: '#25D366' }} />
          <span>WhatsApp Templates</span>
        </button>

        {/* Record Payment Button */}
        <button
          onClick={onOpenPaymentModal}
          className="btn btn-amber btn-sm"
          style={{ height: '36px' }}
        >
          <Plus size={15} />
          <span>Record Fee Payment</span>
        </button>
      </div>
    </header>
  );
}
