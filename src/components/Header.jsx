import React from 'react';
import { Search, Plus, MessageSquare, Scale, User, ShieldCheck } from 'lucide-react';

export default function Header({ 
  searchQuery, 
  setSearchQuery, 
  activeTab, 
  onOpenPaymentModal, 
  onOpenWhatsAppHub,
  onOpenNewCase,
  todayHearingsCount,
  profile
}) {
  return (
    <header style={{
      backgroundColor: '#2874F0',
      color: '#FFFFFF',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1.25rem',
      boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.2)'
    }}>
      
      {/* Flipkart Style Logo Branding */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: '220px' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '4px',
          backgroundColor: '#FFFFFF',
          color: '#2874F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800
        }}>
          <Scale size={22} />
        </div>
        <div>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: 800,
            color: '#FFFFFF',
            fontStyle: 'italic',
            lineHeight: 1
          }}>
            Advocate<span style={{ color: '#FFE500' }}>Desk</span>
          </div>
          <div style={{ fontSize: '0.68rem', color: '#F0F0F0', opacity: 0.9, fontStyle: 'italic' }}>
            Adv. Gajendra Sharma <span style={{ color: '#FFE500', fontWeight: 800 }}>Plus ✦</span>
          </div>
        </div>
      </div>

      {/* Flipkart Style Central Search Bar */}
      <div style={{ flex: 1, maxWidth: '520px', position: 'relative' }}>
        <input
          type="text"
          placeholder="Search for cases, client names, court names, sections..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="form-input"
          style={{
            paddingLeft: '1rem',
            paddingRight: '2.5rem',
            height: '36px',
            fontSize: '0.85rem',
            backgroundColor: '#FFFFFF',
            color: '#212121',
            borderRadius: '2px',
            border: 'none'
          }}
        />
        <Search size={18} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#2874F0' }} />
      </div>

      {/* Header Quick Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <button
          onClick={onOpenNewCase}
          className="btn btn-primary btn-sm"
          style={{ height: '34px', fontSize: '0.78rem' }}
        >
          <Plus size={14} /> + New Case
        </button>

        <button
          onClick={onOpenPaymentModal}
          className="btn btn-amber btn-sm"
          style={{ height: '34px', fontSize: '0.78rem', backgroundColor: '#FF9F00' }}
        >
          <Plus size={14} /> Payment
        </button>

        <button
          onClick={onOpenWhatsAppHub}
          className="btn btn-whatsapp btn-sm"
          style={{ height: '34px', fontSize: '0.78rem' }}
        >
          <MessageSquare size={14} /> WhatsApp
          {todayHearingsCount > 0 && (
            <span style={{
              backgroundColor: '#FFFFFF',
              color: '#25D366',
              fontSize: '0.68rem',
              fontWeight: 900,
              padding: '0.1rem 0.35rem',
              borderRadius: '999px',
              marginLeft: '0.25rem'
            }}>
              {todayHearingsCount}
            </span>
          )}
        </button>
      </div>

    </header>
  );
}
