// Initial pre-seeded mock dataset for AdvocateDesk

// Helper to get formatted date string (YYYY-MM-DD) offset by days
const getOffsetDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

export const initialAdvocateProfile = {
  name: "Adv. Gajendra Sharma",
  title: "Senior Advocate | High Court & District Courts",
  barEnrollment: "MAH/4892/2011",
  chamber: "Chamber No. 408, Lawyers Block, High Court Complex",
  phone: "+91 98765 43210",
  email: "adv.gajendra.sharma@lawdesk.in",
  upiId: "gajendrasharma@upi"
};

export const initialClients = [
  {
    id: "CL-101",
    name: "Ramesh Verma",
    phone: "+919823011223",
    email: "ramesh.verma@gmail.com",
    address: "B-402, Green Park Society, Civil Lines",
    category: "Individual",
    totalAgreedFee: 65000,
    paidFee: 40000,
    createdDate: "2026-01-15",
    notes: "Regular client. Property dispute and recovery matters."
  },
  {
    id: "CL-102",
    name: "Priya Sundaram",
    phone: "+919711823944",
    email: "priya.sundaram@techcorp.in",
    address: "701, Signature Towers, Sector 44",
    category: "Corporate",
    totalAgreedFee: 120000,
    paidFee: 90000,
    createdDate: "2026-02-10",
    notes: "Commercial contract breach arbitration."
  },
  {
    id: "CL-103",
    name: "Vikram Malhotra",
    phone: "+919899123456",
    email: "vikram.m@rediffmail.com",
    address: "Flat 12, Ashoka Apartments, Model Town",
    category: "Individual",
    totalAgreedFee: 85000,
    paidFee: 35000,
    createdDate: "2026-03-01",
    notes: "Anticipatory bail & criminal defense."
  },
  {
    id: "CL-104",
    name: "Sunil Agro Products Pvt Ltd",
    phone: "+919412356789",
    email: "legal@sunilagro.com",
    address: "Industrial Area Phase 2, Plot 45",
    category: "Corporate",
    totalAgreedFee: 150000,
    paidFee: 150000,
    createdDate: "2026-03-20",
    notes: "Cheque bounce case u/s 138 NI Act."
  },
  {
    id: "CL-105",
    name: "Anjali Deshmukh",
    phone: "+919871109876",
    email: "anjali.deshmukh@yahoo.com",
    address: "C-14, Mayur Vihar Phase 1",
    category: "Individual",
    totalAgreedFee: 50000,
    paidFee: 20000,
    createdDate: "2026-05-12",
    notes: "Family court maintenance petition."
  }
];

export const initialCases = [
  {
    id: "CS-2026-01",
    caseNo: "CRL/2026/894",
    title: "State of Maharashtra vs Vikram Malhotra",
    clientId: "CL-103",
    clientName: "Vikram Malhotra",
    caseType: "Criminal Defense",
    courtName: "District & Sessions Court",
    benchRoom: "Courtroom No. 5 (Hon'ble Judge A.K. Joshi)",
    judgeName: "Hon'ble Judge A.K. Joshi",
    opposingParty: "State / Prosecution",
    opposingCounsel: "Adv. S.P. Deshpande (Public Prosecutor)",
    sections: "IPC Sec 420 (Cheating), Sec 468 (Forgery)",
    status: "Active",
    stage: "Framing of Charges",
    nextHearingDate: getOffsetDate(0), // TODAY
    hearingPurpose: "Arguments on Charge Framing & Interim Bail Extension",
    totalFee: 85000,
    paidAmount: 35000,
    factsSummary: "Accused Vikram Malhotra was alleged to have submitted forged financial statements to secure a business loan. Client claims document was prepared by accountant without his knowledge and money was genuine.",
    timelineNotes: [
      { date: "2026-03-02", note: "Anticipatory bail petition filed in District Court." },
      { date: "2026-03-18", note: "Interim protection granted subject to investigation cooperation." },
      { date: "2026-06-10", note: "Chargesheet filed by Police. Copy received." }
    ]
  },
  {
    id: "CS-2026-02",
    caseNo: "CIV/2025/1402",
    title: "Ramesh Verma vs Suresh Kumar & Ors",
    clientId: "CL-101",
    clientName: "Ramesh Verma",
    caseType: "Civil Property Suit",
    courtName: "High Court of Judicature",
    benchRoom: "Courtroom No. 12 (Bench II)",
    judgeName: "Hon'ble Mr. Justice R.N. Banerjee",
    opposingParty: "Suresh Kumar (Brother)",
    opposingCounsel: "Adv. Meena Agarwal",
    sections: "Partition Act Sec 2, Transfer of Property Act Sec 54",
    status: "Active",
    stage: "Cross-Examination of Plaintiff Witness",
    nextHearingDate: getOffsetDate(1), // TOMORROW
    hearingPurpose: "Cross examination of Plaintiff Ramesh Verma (PW-1)",
    totalFee: 65000,
    paidAmount: 40000,
    factsSummary: "Suit for ancestral property partition situated at Civil Lines. Defendant claims prior oral partition deed of 2018, which plaintiff denies as forged.",
    timelineNotes: [
      { date: "2025-11-04", note: "Plaint admitted, injunction order passed restraining third-party creation." },
      { date: "2026-02-14", note: "Written Statement filed by Defendant." },
      { date: "2026-05-20", note: "Issues framed by Court." }
    ]
  },
  {
    id: "CS-2026-03",
    caseNo: "ARB/2026/045",
    title: "Priya Sundaram vs Apex Infra Corp",
    clientId: "CL-102",
    clientName: "Priya Sundaram",
    caseType: "Commercial Arbitration",
    courtName: "Arbitration Tribunal",
    benchRoom: "Tribunal Hall B, Bar Association",
    judgeName: "Sole Arbitrator Justice (Retd.) M.L. Bhatia",
    opposingParty: "Apex Infra Corp",
    opposingCounsel: "Adv. Vikramaditya Rao",
    sections: "Arbitration & Conciliation Act 1996, Sec 11 & Sec 34",
    status: "Active",
    stage: "Final Arguments",
    nextHearingDate: getOffsetDate(3), // IN 3 DAYS
    hearingPurpose: "Submissions on liquidated damages clause validity",
    totalFee: 120000,
    paidAmount: 90000,
    factsSummary: "Claim for recovery of ₹45 Lakhs unpaid consultancy invoices and wrongful termination of software engineering master service agreement.",
    timelineNotes: [
      { date: "2026-02-15", note: "Arbitrator appointed by High Court." },
      { date: "2026-04-05", note: "Claim statement and evidence affidavits filed." }
    ]
  },
  {
    id: "CS-2026-04",
    caseNo: "NI/2025/991",
    title: "Sunil Agro Products vs Apex Traders",
    clientId: "CL-104",
    clientName: "Sunil Agro Products Pvt Ltd",
    caseType: "Cheque Dishonour (138 NI Act)",
    courtName: "Metropolitan Magistrate Court",
    benchRoom: "Courtroom No. 3",
    judgeName: "Hon'ble Magistrate K.S. Rao",
    opposingParty: "Proprietor Apex Traders",
    opposingCounsel: "Adv. D.K. Nair",
    sections: "Negotiable Instruments Act Sec 138 & Sec 141",
    status: "Pending Judgment",
    stage: "Magistrate Summons Issued",
    nextHearingDate: getOffsetDate(7), // IN 7 DAYS
    hearingPurpose: "Appearance of Accused & Plea Recording",
    totalFee: 150000,
    paidAmount: 150000,
    factsSummary: "Cheque No. 441029 worth ₹18,50,000 bounced due to Insufficient Funds. Statutory demand notice issued within 15 days.",
    timelineNotes: [
      { date: "2025-12-01", note: "Statutory notice delivered." },
      { date: "2026-01-20", note: "Criminal complaint filed u/s 138." }
    ]
  },
  {
    id: "CS-2026-05",
    caseNo: "HMA/2026/112",
    title: "Anjali Deshmukh vs Rahul Deshmukh",
    clientId: "CL-105",
    clientName: "Anjali Deshmukh",
    caseType: "Family & Matrimonial",
    courtName: "Family Court Complex",
    benchRoom: "Courtroom No. 2",
    judgeName: "Hon'ble Judge Sunita Kulkarni",
    opposingParty: "Rahul Deshmukh",
    opposingCounsel: "Adv. Harshwardhan Shinde",
    sections: "Hindu Marriage Act Sec 125 & Sec 13(1)(ia)",
    status: "Active",
    stage: "Mediation Center Reference",
    nextHearingDate: getOffsetDate(10),
    hearingPurpose: "Mediation report submission & interim maintenance argument",
    totalFee: 50000,
    paidAmount: 20000,
    factsSummary: "Petition for interim maintenance and custody of minor daughter. Opposing party concealing true salary details.",
    timelineNotes: [
      { date: "2026-05-15", note: "Petition filed along with asset disclosure affidavit." }
    ]
  }
];

export const initialPayments = [
  {
    id: "PAY-501",
    clientId: "CL-101",
    clientName: "Ramesh Verma",
    caseId: "CS-2026-02",
    caseNo: "CIV/2025/1402",
    amount: 40000,
    paymentDate: "2026-01-16",
    paymentMode: "UPI",
    receiptNo: "REC-2026-001",
    notes: "Advance retainer for High Court suit filing."
  },
  {
    id: "PAY-502",
    clientId: "CL-102",
    clientName: "Priya Sundaram",
    caseId: "CS-2026-03",
    caseNo: "ARB/2026/045",
    amount: 90000,
    paymentDate: "2026-02-12",
    paymentMode: "Bank Transfer (NEFT)",
    receiptNo: "REC-2026-002",
    notes: "First 2 tranches of arbitration legal fee."
  },
  {
    id: "PAY-503",
    clientId: "CL-103",
    clientName: "Vikram Malhotra",
    caseId: "CS-2026-01",
    caseNo: "CRL/2026/894",
    amount: 35000,
    paymentDate: "2026-03-02",
    paymentMode: "Cash",
    receiptNo: "REC-2026-003",
    notes: "Bail petition fee deposit."
  },
  {
    id: "PAY-504",
    clientId: "CL-104",
    clientName: "Sunil Agro Products Pvt Ltd",
    caseId: "CS-2026-04",
    caseNo: "NI/2025/991",
    amount: 150000,
    paymentDate: "2026-03-22",
    paymentMode: "Cheque",
    receiptNo: "REC-2026-004",
    notes: "Full professional fee cleared."
  },
  {
    id: "PAY-505",
    clientId: "CL-105",
    clientName: "Anjali Deshmukh",
    caseId: "CS-2026-05",
    caseNo: "HMA/2026/112",
    amount: 20000,
    paymentDate: "2026-05-14",
    paymentMode: "UPI",
    receiptNo: "REC-2026-005",
    notes: "Retainer deposit."
  }
];

export const defaultWhatsAppTemplates = {
  hearingReminder: `Respected *{client_name}*,

This is a reminder from *{advocate_name}*'s office regarding your case:

📌 *Case No:* {case_no} ({case_title})
🏛️ *Court:* {court_name}
📍 *Bench / Room:* {bench_room}
🗓️ *Next Hearing Date:* {next_date}
⚖️ *Purpose:* {hearing_purpose}

Kindly ensure your presence 30 minutes prior to the scheduled court time.

Thank you,
*Chamber of {advocate_name}*
📞 {advocate_phone}`,

  feeReminder: `Respected *{client_name}*,

Regarding your ongoing case *{case_no}* at *{court_name}*:

💳 *Total Agreed Fee:* ₹{total_fee}
✅ *Amount Paid:* ₹{paid_amount}
⚠️ *Remaining Balance Dues:* ₹{pending_dues}

Kindly arrange to clear the pending fee amount at your earliest convenience. You can pay via UPI or Bank Transfer.

*UPI ID:* {upi_id}

Thank you for your cooperation!
*Chamber of {advocate_name}*`,

  combinedReminder: `Respected *{client_name}*,

Greetings from the Chamber of *{advocate_name}*. Here is your case update:

🗓️ *NEXT COURT HEARING:*
• *Case No:* {case_no} ({case_title})
• *Date:* {next_date}
• *Court:* {court_name} ({bench_room})
• *Hearing Purpose:* {hearing_purpose}

💳 *FEE ACCOUNT SUMMARY:*
• Total Agreed Fee: ₹{total_fee}
• Amount Paid to Date: ₹{paid_amount}
• *Pending Balance Dues: ₹{pending_dues}*

Please make note of the upcoming date and kindly clear the pending balance.

Regards,
*{advocate_name}*
📞 {advocate_phone}`
};
