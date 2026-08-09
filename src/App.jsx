import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MobileBottomNav from './components/MobileBottomNav';
import Dashboard from './components/Dashboard';
import Cases from './components/Cases';
import Clients from './components/Clients';
import Hearings from './components/Hearings';
import Fees from './components/Fees';
import WhatsAppAutomation from './components/WhatsAppAutomation';
import AICaseAssistant from './components/AICaseAssistant';
import { 
  ClientModal, 
  CaseModal, 
  PaymentModal, 
  HearingOutcomeModal, 
  CaseDetailModal, 
  ReceiptModal 
} from './components/Modals';
import { loadAppData, saveAppData } from './utils/storage';

export default function App() {
  const [appData, setAppData] = useState(() => loadAppData());
  const [activeTab, setActiveTab] = useState('hearings');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState(null);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isHearingOutcomeModalOpen, setIsHearingOutcomeModalOpen] = useState(false);
  const [selectedCaseForOutcome, setSelectedCaseForOutcome] = useState(null);

  const [isCaseDetailModalOpen, setIsCaseDetailModalOpen] = useState(false);
  const [selectedCaseDetail, setSelectedCaseDetail] = useState(null);

  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  // Sync to local storage on change
  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  const { profile, clients, cases, payments, templates } = appData;

  // Handlers for Clients
  const handleSaveClient = (clientObj) => {
    setAppData(prev => {
      const exists = prev.clients.some(c => c.id === clientObj.id);
      const updatedClients = exists
        ? prev.clients.map(c => c.id === clientObj.id ? clientObj : c)
        : [clientObj, ...prev.clients];
      return { ...prev, clients: updatedClients };
    });
  };

  const handleDeleteClient = (clientId) => {
    if (window.confirm("Are you sure you want to delete this client record?")) {
      setAppData(prev => ({
        ...prev,
        clients: prev.clients.filter(c => c.id !== clientId)
      }));
    }
  };

  // Handlers for Cases
  const handleSaveCase = (caseObj) => {
    setAppData(prev => {
      const exists = prev.cases.some(c => c.id === caseObj.id);
      const updatedCases = exists
        ? prev.cases.map(c => c.id === caseObj.id ? caseObj : c)
        : [caseObj, ...prev.cases];

      const updatedClients = prev.clients.map(cl => {
        if (cl.id === caseObj.clientId) {
          return {
            ...cl,
            totalAgreedFee: Math.max(cl.totalAgreedFee, caseObj.totalFee || 0)
          };
        }
        return cl;
      });

      return { ...prev, cases: updatedCases, clients: updatedClients };
    });
  };

  const handleDeleteCase = (caseId) => {
    if (window.confirm("Are you sure you want to delete this case file?")) {
      setAppData(prev => ({
        ...prev,
        cases: prev.cases.filter(c => c.id !== caseId)
      }));
    }
  };

  // Handler for Payment Record
  const handleSavePayment = (paymentObj) => {
    setAppData(prev => {
      const updatedPayments = [paymentObj, ...prev.payments];

      const updatedClients = prev.clients.map(cl => {
        if (cl.id === paymentObj.clientId) {
          return { ...cl, paidFee: (Number(cl.paidFee) || 0) + Number(paymentObj.amount) };
        }
        return cl;
      });

      const updatedCases = prev.cases.map(cs => {
        if (cs.id === paymentObj.caseId) {
          return { ...cs, paidAmount: (Number(cs.paidAmount) || 0) + Number(paymentObj.amount) };
        }
        return cs;
      });

      return {
        ...prev,
        payments: updatedPayments,
        clients: updatedClients,
        cases: updatedCases
      };
    });

    setSelectedReceipt(paymentObj);
    setIsReceiptModalOpen(true);
  };

  // Handler for Hearing Outcome & Next Date Update
  const handleSaveHearingOutcome = ({ caseId, outcomeNote, nextDate, nextPurpose, newStage }) => {
    setAppData(prev => {
      const updatedCases = prev.cases.map(cs => {
        if (cs.id === caseId) {
          const todayStr = new Date().toISOString().split('T')[0];
          const newNoteObj = { date: todayStr, note: outcomeNote };
          return {
            ...cs,
            stage: newStage || cs.stage,
            nextHearingDate: nextDate,
            hearingPurpose: nextPurpose || cs.hearingPurpose,
            timelineNotes: [newNoteObj, ...(cs.timelineNotes || [])]
          };
        }
        return cs;
      });
      return { ...prev, cases: updatedCases };
    });
  };

  // Handler for Templates update
  const handleSaveTemplates = (newTemplates) => {
    setAppData(prev => ({
      ...prev,
      templates: newTemplates
    }));
    alert("WhatsApp message templates saved successfully!");
  };

  // Quick Action Openers
  const openNewClientModal = (cl = null) => {
    setEditingClient(cl);
    setIsClientModalOpen(true);
  };

  const openNewCaseModal = (cs = null) => {
    setEditingCase(cs);
    setIsCaseModalOpen(true);
  };

  const openCaseDetail = (cs) => {
    setSelectedCaseDetail(cs);
    setIsCaseDetailModalOpen(true);
  };

  const openHearingOutcome = (cs) => {
    setSelectedCaseForOutcome(cs);
    setIsHearingOutcomeModalOpen(true);
  };

  const openAICaseStudy = (cs) => {
    setActiveTab('ai');
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todayHearingsCount = cases.filter(c => c.nextHearingDate === todayStr).length;

  return (
    <div className="app-container">
      {/* Desktop Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenNewCase={() => openNewCaseModal()}
        onOpenNewClient={() => openNewClientModal()}
      />

      {/* Main Workspace Area */}
      <div className="main-content">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab={activeTab}
          onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
          onOpenWhatsAppHub={() => setActiveTab('whatsapp')}
          todayHearingsCount={todayHearingsCount}
        />

        {/* View Router */}
        <main>
          {activeTab === 'dashboard' && (
            <Dashboard
              cases={cases}
              clients={clients}
              payments={payments}
              profile={profile}
              templates={templates}
              setActiveTab={setActiveTab}
              onSelectCase={openCaseDetail}
              onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
            />
          )}

          {activeTab === 'cases' && (
            <Cases
              cases={cases}
              clients={clients}
              profile={profile}
              templates={templates}
              onOpenCaseModal={openNewCaseModal}
              onDeleteCase={handleDeleteCase}
              onOpenCaseDetailModal={openCaseDetail}
              onOpenAICaseAnalyzer={openAICaseStudy}
            />
          )}

          {activeTab === 'clients' && (
            <Clients
              clients={clients}
              cases={cases}
              profile={profile}
              templates={templates}
              onOpenClientModal={openNewClientModal}
              onDeleteClient={handleDeleteClient}
              onSelectClientForCaseFilter={(cl) => {
                setSearchQuery(cl.name);
                setActiveTab('cases');
              }}
            />
          )}

          {activeTab === 'hearings' && (
            <Hearings
              cases={cases}
              clients={clients}
              profile={profile}
              templates={templates}
              onOpenHearingOutcomeModal={openHearingOutcome}
              onOpenCaseDetailModal={openCaseDetail}
            />
          )}

          {activeTab === 'fees' && (
            <Fees
              payments={payments}
              clients={clients}
              cases={cases}
              profile={profile}
              templates={templates}
              onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
              onViewReceipt={(p) => {
                setSelectedReceipt(p);
                setIsReceiptModalOpen(true);
              }}
            />
          )}

          {activeTab === 'whatsapp' && (
            <WhatsAppAutomation
              cases={cases}
              clients={clients}
              profile={profile}
              templates={templates}
              onSaveTemplates={handleSaveTemplates}
            />
          )}

          {activeTab === 'ai' && (
            <AICaseAssistant
              cases={cases}
              clients={clients}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar for Mobile Phones */}
      <MobileBottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Modals Container */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onSave={handleSaveClient}
        editingClient={editingClient}
      />

      <CaseModal
        isOpen={isCaseModalOpen}
        onClose={() => setIsCaseModalOpen(false)}
        onSave={handleSaveCase}
        editingCase={editingCase}
        clients={clients}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSave={handleSavePayment}
        clients={clients}
        cases={cases}
      />

      <HearingOutcomeModal
        isOpen={isHearingOutcomeModalOpen}
        onClose={() => setIsHearingOutcomeModalOpen(false)}
        onSave={handleSaveHearingOutcome}
        caseItem={selectedCaseForOutcome}
      />

      <CaseDetailModal
        isOpen={isCaseDetailModalOpen}
        onClose={() => setIsCaseDetailModalOpen(false)}
        caseItem={selectedCaseDetail}
        client={clients.find(cl => cl.id === selectedCaseDetail?.clientId)}
      />

      <ReceiptModal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        payment={selectedReceipt}
        profile={profile}
      />
    </div>
  );
}
