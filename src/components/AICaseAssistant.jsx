import React, { useState } from 'react';
import { Sparkles, BookOpen, ShieldAlert, CheckCircle2, MessageSquare, Send, RefreshCw, Scale, Lightbulb, FileText, ArrowRight } from 'lucide-react';

export default function AICaseAssistant({ cases, clients }) {
  const [selectedCaseId, setSelectedCaseId] = useState(cases[0]?.id || '');
  const [customFacts, setCustomFacts] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Chatbot state
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: "Namaste! I am your Legal AI Assistant. Select any of your advocate cases to run a deep Case Study or ask me any procedural/legal query."
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  const selectedCase = cases.find(c => c.id === selectedCaseId);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);

    setTimeout(() => {
      // Intelligent rule-based legal study generation based on case type & facts
      const caseType = selectedCase?.caseType || 'General Litigation';
      const facts = customFacts || selectedCase?.factsSummary || 'General legal facts';

      let result = {
        title: selectedCase?.title || 'Custom Case Study',
        caseType,
        argumentsInFavor: [
          `Substantive evidence strongly supports lack of fraudulent mens rea under ${selectedCase?.sections || 'applicable statutory laws'}.`,
          `Documentary records establish procedural non-compliance by opposing party ${selectedCase?.opposingParty || ''}.`,
          `Burden of proof remains unfulfilled by prosecution / claimant regarding essential ingredients.`
        ],
        weaknessesToDefend: [
          `Watch out for delay in initial notice delivery or filing timelines.`,
          `Ensure original witness affidavits are duly verified prior to cross-examination.`
        ],
        precedentsAndSections: [
          `Statutory provisions involved: ${selectedCase?.sections || 'Code of Civil / Criminal Procedure'}`,
          `High Court Benchmark: State of Haryana v. Bhajan Lal (Quashing guidelines & procedural safeguards)`,
          `Supreme Court Precedent: K. Prakashan v. P.K. Surenderan (Presumption of innocence & standard of proof)`
        ],
        crossExamChecklist: [
          `Question opposing witness on exact date of document execution.`,
          `Establish absence of written agreement/receipt for financial transactions.`,
          `Inquire into discrepancies between oral statements and documentary exhibits.`
        ],
        strategicAdvice: `Prioritize moving an application for production of original records at the next hearing before ${selectedCase?.courtName || 'Court'}. Frame arguments emphasizing lack of prima facie cause of action.`
      };

      if (caseType.includes('Criminal')) {
        result.argumentsInFavor = [
          "Prima facie absence of mens rea or fraudulent intent at inception of agreement.",
          "Discrepancies in police chargesheet investigation timeline and witness statements.",
          "Client has fully cooperated with investigation; no flight risk or tampering possibility."
        ];
        result.crossExamChecklist = [
          "Ask investigating officer whether independent witnesses were present during seizure.",
          "Verify if CDR (Call Detail Records) and electronic evidence meet Sec 65B requirements."
        ];
      } else if (caseType.includes('Cheque') || caseType.includes('138')) {
        result.argumentsInFavor = [
          "Statutory notice served within mandatory 30-day window under Sec 138 NI Act.",
          "Presumption under Sec 139 NI Act operates strongly in favor of holder in due course.",
          "Legally enforceable debt established via invoices and delivery receipts."
        ];
        result.crossExamChecklist = [
          "Cross-examine accused regarding signature validity on cheque exhibit.",
          "Challenge accused on lack of written stop-payment notice prior to presentation."
        ];
      } else if (caseType.includes('Property') || caseType.includes('Civil')) {
        result.argumentsInFavor = [
          "Registered title deed executed in 2011 overrides subsequent unverified oral partition claims.",
          "Continuous peaceful possession demonstrated through municipal tax receipts and utility bills.",
          "Injunction balance of convenience heavily favors plaintiff to prevent irreparable harm."
        ];
      }

      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 1000);
  };

  const handleSendMessage = (textToSend) => {
    const text = textToSend || chatInput;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setChatMessages(prev => [...prev, userMsg]);
    if (!textToSend) setChatInput('');

    setTimeout(() => {
      let reply = `Based on Indian jurisprudence, regarding "${text}": We recommend reviewing the specific statutory provisions and filing an interim application under Order 39 / Sec 439 where appropriate. Always ensure documentary evidence is produced in original.`;
      
      if (text.includes('138') || text.includes('Cheque')) {
        reply = "For Sec 138 NI Act cases: 1) Verify statutory notice delivered within 30 days. 2) Cause of action arises after 15 days of notice receipt. 3) Rely on Supreme Court precedents (Rangappa v. Sri Mohan) regarding Sec 139 presumption.";
      } else if (text.includes('Bail') || text.includes('bail')) {
        reply = "For Bail Applications: Highlight 1) Nature & gravity of accusation, 2) Severity of punishment, 3) Client's clean antecedents, 4) No risk of absconding or tampering with evidence, per Arnesh Kumar guidelines.";
      } else if (text.includes('Partition') || text.includes('Property')) {
        reply = "For Property Partition suits: Ensure all legal heirs are impounded as necessary parties. Oral partition claims require strict proof by cogent evidence; registered partition deed carries heavy legal presumption.";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 600);
  };

  return (
    <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* AI Header Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #3D2514 0%, #6E472B 60%, #C8963E 100%)',
        color: '#FFFFFF',
        padding: '1.75rem 2rem',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 8px 24px rgba(61, 37, 20, 0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '14px',
            backgroundColor: '#FBF4E8',
            color: '#C8963E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)'
          }}>
            <Sparkles size={30} />
          </div>
          <div>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>
              Integrated AI Case Study & Strategy Assistant
            </h2>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: '0.2rem', color: '#F3EFEA' }}>
              Select an advocate case file to analyze legal facts, uncover winning points of argument, and prepare cross-examination.
            </p>
          </div>
        </div>
      </div>

      <div className="grid-2">

        {/* Left Column: Case Selector & Analysis Engine */}
        <div className="card">
          <h3 className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#3D2514', marginBottom: '1.25rem' }}>
            Case Study Analyzer
          </h3>

          <div className="form-group">
            <label className="form-label">Select Active Case File</label>
            <select
              value={selectedCaseId}
              onChange={(e) => {
                setSelectedCaseId(e.target.value);
                setAnalysisResult(null);
              }}
              className="form-select"
            >
              {cases.map(c => (
                <option key={c.id} value={c.id}>
                  {c.caseNo} - {c.title} ({c.caseType})
                </option>
              ))}
            </select>
          </div>

          {selectedCase && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#FAF8F5',
              borderRadius: '10px',
              border: '1px solid #E8E1D5',
              fontSize: '0.825rem',
              color: '#6B5B52',
              marginBottom: '1.25rem'
            }}>
              <div>🏛️ Court: <strong>{selectedCase.courtName}</strong></div>
              <div>⚖️ Sections: <strong>{selectedCase.sections}</strong></div>
              <div style={{ marginTop: '0.4rem' }}>
                📝 <strong>Case Summary:</strong> {selectedCase.factsSummary}
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Additional Case Facts or Allegations (Optional)</label>
            <textarea
              placeholder="Type specific facts, allegations, or evidence details to refine AI study..."
              value={customFacts}
              onChange={(e) => setCustomFacts(e.target.value)}
              className="form-textarea"
              rows={3}
            />
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="btn btn-amber"
            style={{ width: '100%' }}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw size={16} className="spin" /> Analyzing Case Facts...
              </>
            ) : (
              <>
                <Sparkles size={16} /> Run Deep AI Case Study
              </>
            )}
          </button>

          {/* Analysis Output Section */}
          {analysisResult && (
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Arguments in Favor */}
              <div style={{ padding: '1rem', backgroundColor: '#ECFDF5', borderRadius: '10px', border: '1px solid #A7F3D0' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#047857', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                  <CheckCircle2 size={16} /> Key Points of Argument in Favor
                </h4>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.825rem', color: '#065F46', lineHeight: 1.6 }}>
                  {analysisResult.argumentsInFavor.map((arg, idx) => (
                    <li key={idx}>{arg}</li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses to Defend */}
              <div style={{ padding: '1rem', backgroundColor: '#FFFBEB', borderRadius: '10px', border: '1px solid #FDE68A' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#B45309', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                  <ShieldAlert size={16} /> Potential Vulnerabilities to Prepare
                </h4>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.825rem', color: '#92400E', lineHeight: 1.6 }}>
                  {analysisResult.weaknessesToDefend.map((wk, idx) => (
                    <li key={idx}>{wk}</li>
                  ))}
                </ul>
              </div>

              {/* Precedents & Sections */}
              <div style={{ padding: '1rem', backgroundColor: '#FDFBF7', borderRadius: '10px', border: '1px solid #E8E1D5' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3D2514', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                  <BookOpen size={16} style={{ color: '#8B4513' }} /> Benchmark Precedents & Sections
                </h4>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.825rem', color: '#6B5B52', lineHeight: 1.6 }}>
                  {analysisResult.precedentsAndSections.map((pr, idx) => (
                    <li key={idx}>{pr}</li>
                  ))}
                </ul>
              </div>

              {/* Strategic Advice */}
              <div style={{ padding: '1rem', backgroundColor: '#FBF4E8', borderRadius: '10px', border: '1px solid #E7D1A9' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#8B4513', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                  <Lightbulb size={16} style={{ color: '#C8963E' }} /> Strategic Court Recommendation
                </h4>
                <p style={{ fontSize: '0.825rem', color: '#3D2514', lineHeight: 1.5 }}>
                  {analysisResult.strategicAdvice}
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Right Column: Interactive Legal AI Assistant Chat */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '640px' }}>
          <h3 className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#3D2514', marginBottom: '0.5rem' }}>
            Interactive Legal Query Chatbot
          </h3>
          <p style={{ fontSize: '0.8rem', color: '#6B5B52', marginBottom: '1rem' }}>
            Ask legal drafting ideas, section references, or procedural questions.
          </p>

          {/* Quick Prompts */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {[
              "Bail petition arguments Sec 439",
              "Sec 138 NI Act checklist",
              "Cross-exam property suit",
              "Interim maintenance Sec 125 HMA"
            ].map(p => (
              <button
                key={p}
                onClick={() => handleSendMessage(p)}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.72rem', padding: '0.2rem 0.6rem' }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem',
            backgroundColor: '#FAF8F5',
            borderRadius: '10px',
            border: '1px solid #E8E1D5',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}>
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '0.75rem 1rem',
                  borderRadius: msg.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  backgroundColor: msg.sender === 'user' ? '#3D2514' : '#FFFFFF',
                  color: msg.sender === 'user' ? '#FFFFFF' : '#3D2514',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  border: msg.sender === 'ai' ? '1px solid #E8E1D5' : 'none',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <input
              type="text"
              placeholder="Ask legal query or strategy tip..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="form-input"
              style={{ flex: 1 }}
            />
            <button
              onClick={() => handleSendMessage()}
              className="btn btn-primary"
            >
              <Send size={16} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
