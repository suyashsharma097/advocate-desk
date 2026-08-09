import React, { useState } from 'react';
import { MessageSquareShare, MessageSquare, Send, Edit3, Check, RefreshCw, Smartphone, Copy, HelpCircle } from 'lucide-react';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp';

export default function WhatsAppAutomation({ 
  cases, 
  clients, 
  profile, 
  templates, 
  onSaveTemplates 
}) {
  const [activeTemplateTab, setActiveTemplateTab] = useState('hearingReminder');
  const [currentTemplates, setCurrentTemplates] = useState(templates);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  const [selectedCaseId, setSelectedCaseId] = useState(cases[0]?.id || '');
  const selectedCase = cases.find(c => c.id === selectedCaseId) || cases[0] || {};
  const selectedClient = clients.find(cl => cl.id === selectedCase?.clientId) || clients[0] || {};

  const handleTemplateChange = (val) => {
    setCurrentTemplates(prev => ({
      ...prev,
      [activeTemplateTab]: val
    }));
  };

  const handleSave = () => {
    onSaveTemplates(currentTemplates);
  };

  // Preview generated message
  const previewMessage = generateWhatsAppMessage({
    template: currentTemplates[activeTemplateTab],
    client: selectedClient,
    caseItem: selectedCase,
    profile
  });

  const handleTestSend = () => {
    openWhatsApp(selectedClient.phone, previewMessage);
  };

  const handleCopyPreview = () => {
    navigator.clipboard.writeText(previewMessage);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  return (
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Top Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #1EBE57 0%, #128C7E 100%)',
        color: '#FFFFFF',
        padding: '1.5rem 2rem',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 6px 20px rgba(37, 211, 102, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            backgroundColor: '#FFFFFF',
            color: '#128C7E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <MessageSquareShare size={30} />
          </div>
          <div>
            <h2 className="font-serif" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFFFF' }}>
              WhatsApp Client Automation Hub
            </h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '0.15rem' }}>
              Notify your advocate clients about court hearing dates and pending fee dues instantly via WhatsApp.
            </p>
          </div>
        </div>
      </div>

      <div className="grid-2">

        {/* Left Column: Template Customizer */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514' }}>
              Message Template Customizer
            </h3>
            <button onClick={handleSave} className="btn btn-primary btn-sm">
              <Check size={14} /> Save Templates
            </button>
          </div>

          {/* Tabs */}
          <div className="tabs-nav" style={{ marginBottom: '1rem' }}>
            <button
              onClick={() => setActiveTemplateTab('hearingReminder')}
              className={`tab-btn ${activeTemplateTab === 'hearingReminder' ? 'active' : ''}`}
            >
              📅 Hearing Date
            </button>
            <button
              onClick={() => setActiveTemplateTab('feeReminder')}
              className={`tab-btn ${activeTemplateTab === 'feeReminder' ? 'active' : ''}`}
            >
              💳 Fee Dues
            </button>
            <button
              onClick={() => setActiveTemplateTab('combinedReminder')}
              className={`tab-btn ${activeTemplateTab === 'combinedReminder' ? 'active' : ''}`}
            >
              🔔 Combined
            </button>
          </div>

          <div className="form-group">
            <label className="form-label">Template Message Format</label>
            <textarea
              rows={11}
              value={currentTemplates[activeTemplateTab] || ''}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="form-textarea"
              style={{ fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.5 }}
            />
          </div>

          {/* Tags Helper */}
          <div style={{ padding: '0.85rem 1rem', backgroundColor: '#FAF8F5', borderRadius: '8px', border: '1px solid #E8E1D5' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8B4513', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <HelpCircle size={14} /> Available Smart Placeholders:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', fontSize: '0.7rem' }}>
              {['{client_name}', '{case_no}', '{case_title}', '{court_name}', '{bench_room}', '{next_date}', '{hearing_purpose}', '{total_fee}', '{paid_amount}', '{pending_dues}', '{advocate_name}', '{advocate_phone}'].map(tag => (
                <span key={tag} style={{ padding: '0.15rem 0.4rem', backgroundColor: '#FFFFFF', border: '1px solid #E8E1D5', borderRadius: '4px', color: '#3D2514' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Mobile WhatsApp Message Preview */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3D2514', marginBottom: '1rem' }}>
              Live Message Mobile Preview
            </h3>

            {/* Test Case Selector */}
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Preview Using Case File</label>
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="form-select"
              >
                {cases.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.caseNo} - {c.clientName} ({c.title})
                  </option>
                ))}
              </select>
            </div>

            {/* Phone Screen Mockup */}
            <div style={{
              backgroundColor: '#E5DDD5',
              backgroundImage: 'radial-gradient(#C8BBAF 1px, transparent 0)',
              backgroundSize: '16px 16px',
              borderRadius: '12px',
              padding: '1.25rem',
              border: '2px solid #C4B5A5',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)',
              minHeight: '280px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end'
            }}>
              <div style={{
                backgroundColor: '#DCF8C6',
                color: '#111111',
                padding: '1rem 1.15rem',
                borderRadius: '12px 12px 0 12px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                whiteSpace: 'pre-wrap',
                fontSize: '0.85rem',
                lineHeight: 1.5,
                maxWidth: '92%',
                alignSelf: 'flex-end'
              }}>
                {previewMessage}
                <div style={{ fontSize: '0.65rem', color: '#667781', textAlign: 'right', marginTop: '0.4rem' }}>
                  Just now ✓✓
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button
              onClick={handleTestSend}
              className="btn btn-whatsapp"
              style={{ flex: 1 }}
            >
              <Send size={16} /> Open WhatsApp Web & Send
            </button>

            <button
              onClick={handleCopyPreview}
              className="btn btn-secondary"
            >
              <Copy size={16} /> {copiedSuccess ? 'Copied!' : 'Copy Text'}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
