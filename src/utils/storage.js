import { initialAdvocateProfile, initialClients, initialCases, initialPayments, defaultWhatsAppTemplates } from '../data/initialData';

const STORAGE_KEY = 'advocate_desk_v1';

export const loadAppData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaultData = {
        profile: initialAdvocateProfile,
        clients: initialClients,
        cases: initialCases,
        payments: initialPayments,
        templates: defaultWhatsAppTemplates
      };
      saveAppData(defaultData);
      return defaultData;
    }
    const parsed = JSON.parse(raw);
    // Ensure advocate profile name is updated
    parsed.profile = { ...initialAdvocateProfile, ...parsed.profile, name: "Adv. Gajendra Sharma" };
    return parsed;
  } catch (err) {
    console.error('Failed to load storage data:', err);
    return {
      profile: initialAdvocateProfile,
      clients: initialClients,
      cases: initialCases,
      payments: initialPayments,
      templates: defaultWhatsAppTemplates
    };
  }
};

export const saveAppData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save to storage:', err);
  }
};

export const resetToInitialData = () => {
  const defaultData = {
    profile: initialAdvocateProfile,
    clients: initialClients,
    cases: initialCases,
    payments: initialPayments,
    templates: defaultWhatsAppTemplates
  };
  saveAppData(defaultData);
  return defaultData;
};
