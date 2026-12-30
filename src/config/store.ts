export const store = {
  name: 'AarogyaPlus',
  fullName: 'AarogyaPlus Medical & General Store',
  tagline: 'Your Health. Our Priority.',
  city: 'Ambernath, Thane, Maharashtra, India',
  address: '[Complete licensed premises address — add before launch]',
  phone: '',
  email: '',
  whatsapp: '',
  mapUrl: '',
  openingHours: 'Monday–Sunday · 9:00 AM–10:00 PM (demo hours)',
  legalBusinessName: '[Registered business name — add before launch]',
  gstin: '',
  fssai: '',
  drugLicences: [
    { form: 'Retail Drug Licence Form 20', number: '', status: 'Not provided' },
    { form: 'Retail Drug Licence Form 21', number: '', status: 'Not provided' },
  ],
  pharmacist: { name: '', qualification: '', registration: '', council: '', hours: '' },
  grievanceOfficer: { name: '', designation: '', email: '', phone: '' },
  social: { instagram: '', facebook: '' },
  demoMode: true,
  businessInfoVerified: false,
} as const;

export const configurationGaps = () => {
  const checks: [string, boolean][] = [
    ['Complete licensed premises address', !store.address.startsWith('[')],
    ['Business phone number', Boolean(store.phone)],
    ['Business email address', Boolean(store.email)],
    ['Verified drug licence details', store.drugLicences.every((licence) => Boolean(licence.number))],
    ['Registered pharmacist details', Boolean(store.pharmacist.name && store.pharmacist.registration)],
    ['Business information verification', store.businessInfoVerified],
  ];
  return checks.filter(([, complete]) => !complete).map(([label]) => label);
};
