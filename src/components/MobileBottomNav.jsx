import React from 'react';
import { CalendarDays, Briefcase, Users, Receipt, Sparkles } from 'lucide-react';

export default function MobileBottomNav({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'hearings', label: 'Next Dates', icon: CalendarDays },
    { id: 'cases', label: 'Cases', icon: Briefcase },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'fees', label: 'Fees', icon: Receipt },
    { id: 'ai', label: 'Legal AI', icon: Sparkles, gold: true },
  ];

  return (
    <nav className="mobile-bottom-nav">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`mobile-nav-btn ${isActive ? 'active' : ''}`}
          >
            <Icon size={20} style={{ color: isActive ? '#8B4513' : (item.gold ? '#C8963E' : '#65564A') }} />
            <span style={{ fontSize: '0.72rem', fontWeight: isActive ? 700 : 500 }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
