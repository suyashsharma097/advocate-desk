// WhatsApp Helper Utility for AdvocateDesk

export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  // Remove non-numeric chars except leading +
  let cleaned = phone.replace(/[^0-9]/g, '');
  // If Indian 10 digit number without country code, prepend 91
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }
  return cleaned;
};

export const generateWhatsAppMessage = ({ template, client, caseItem, profile }) => {
  if (!template) return '';

  let message = template;

  const totalFee = caseItem?.totalFee ?? client?.totalAgreedFee ?? 0;
  const paidFee = caseItem?.paidAmount ?? client?.paidFee ?? 0;
  const pendingDues = Math.max(0, totalFee - paidFee);

  const replacements = {
    '{client_name}': client?.name || 'Client',
    '{case_no}': caseItem?.caseNo || 'N/A',
    '{case_title}': caseItem?.title || 'Legal Matter',
    '{court_name}': caseItem?.courtName || 'Hon\'ble Court',
    '{bench_room}': caseItem?.benchRoom || 'Courtroom',
    '{next_date}': caseItem?.nextHearingDate || 'Scheduled Date',
    '{hearing_purpose}': caseItem?.hearingPurpose || 'Court Proceedings',
    '{total_fee}': totalFee.toLocaleString('en-IN'),
    '{paid_amount}': paidFee.toLocaleString('en-IN'),
    '{pending_dues}': pendingDues.toLocaleString('en-IN'),
    '{advocate_name}': profile?.name || 'Advocate',
    '{advocate_phone}': profile?.phone || '',
    '{upi_id}': profile?.upiId || 'advocate@upi'
  };

  Object.entries(replacements).forEach(([key, val]) => {
    message = message.replaceAll(key, val);
  });

  return message;
};

export const openWhatsApp = (phone, text) => {
  const formattedPhone = formatPhoneNumber(phone);
  const encodedText = encodeURIComponent(text);
  const url = `https://wa.me/${formattedPhone}?text=${encodedText}`;
  window.open(url, '_blank');
};
