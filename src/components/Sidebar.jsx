import React from 'react';
import { 
  CalendarDays, 
  Briefcase, 
  Users, 
  Receipt, 
  Sparkles, 
  Scale,
  Plus
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, profile, onOpenNewCase, onOpenNewClient }) {
  const navItems = [
    { id: 'hearings', label: 'Next Case Dates', icon: CalendarDays, badge: 'Today' },
    { id: 'cases', label: 'Case Files & Details', icon: Briefcase },
    { id: 'clients', label: 'Client Records & Dues', icon: Users },
    { id: 'fees', label: 'Fee Payments', icon: Receipt },
    { id: 'ai', label: 'AI Case Study Assistant', icon: Sparkles, gold: true },
  ];

  return (
    <aside className="desktop-sidebar" style={{
      width: '250px',
      backgroundColor: '#FFFFFF',
      borderRight: '1px solid #E6DFD3',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      minHeight: '100vh'
    }}>
      {/* Brand */}
      <div style={{
        padding: '1.25rem 1.5rem',
        borderBottom: '1px solid #E6DFD3',
        backgroundColor: '#FDFBF8'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '8px',
            backgroundColor: '#3D2514',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Scale size={20} />
          </div>
          <div>
            <h1 className="font-serif" style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              color: '#3D2514',
              lineHeight: 1.1
            }}>
              ADVOCATE<span style={{ color: '#8B4513' }}>DESK</span>
            </h1>
            <p style={{ fontSize: '0.72rem', color: '#65564A', fontWeight: 600 }}>
              Advocate Work Assistant
            </p>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div style={{ padding: '1rem', borderBottom: '1px solid #E6DFD3', display: 'flex', gap: '0.5rem' }}>
        <button 
          onClick={onOpenNewCase}
          className="btn btn-primary btn-sm" 
          style={{ flex: 1, fontSize: '0.78rem' }}
        >
          <Plus size={14} /> + Case File
        </button>
        <button 
          onClick={onOpenNewClient}
          className="btn btn-secondary btn-sm" 
          style={{ flex: 1, fontSize: '0.78rem' }}
        >
          <Plus size={14} /> + Client
        </button>
      </div>

      {/* Direct Navigation */}
      <nav style={{ flex: 1, padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '0.75rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? '#F4EFEA' : 'transparent',
                color: isActive ? '#3D2514' : '#65564A',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Icon size={18} style={{ color: isActive ? '#8B4513' : (item.gold ? '#C8963E' : 'inherit') }} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.4rem',
                  borderRadius: '999px',
                  backgroundColor: '#FEF2F2',
                  color: '#B91C1C'
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Advocate Info */}
      <div style={{
        margin: '0.85rem',
        padding: '0.85rem',
        borderRadius: '8px',
        backgroundColor: '#FAF8F5',
        border: '1px solid #E6DFD3'
      }}>
        <div style={{ fontSize: '0.825rem', fontWeight: 700, color: '#3D2514' }}>
          {profile?.name || 'Adv. Gajendra Sharma'}
        </div>
        <div style={{ fontSize: '0.72rem', color: '#65564A' }}>
          Enr: {profile?.barEnrollment}
        </div>
      </div>
    </aside>
  );
}
