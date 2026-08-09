import React from 'react';
import { CalendarDays, Briefcase, Users, Receipt, MessageSquare, Sparkles } from 'lucide-react';

export default function CategoriesBar({ activeTab, setActiveTab }) {
  const categories = [
    { id: 'hearings', label: 'Next Case Dates', icon: CalendarDays, tag: 'Today' },
    { id: 'cases', label: 'Case Files & Details', icon: Briefcase },
    { id: 'clients', label: 'Client Records & Dues', icon: Users },
    { id: 'fees', label: 'Fee Payments', icon: Receipt },
    { id: 'whatsapp', label: 'WhatsApp Alerts', icon: MessageSquare },
    { id: 'ai', label: 'AI Case Study', icon: Sparkles, gold: true },
  ];

  return (
    <div className="fk-categories-bar">
      {categories.map(cat => {
        const Icon = cat.icon;
        const isActive = activeTab === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`fk-cat-item ${isActive ? 'active' : ''}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Icon size={16} style={{ color: isActive ? '#2874F0' : (cat.gold ? '#FF9F00' : 'inherit') }} />
              <span>{cat.label}</span>
              {cat.tag && (
                <span style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  backgroundColor: '#FFEBEE',
                  color: '#C62828',
                  padding: '0.05rem 0.35rem',
                  borderRadius: '2px'
                }}>
                  {cat.tag}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
