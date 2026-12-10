/** Shared helpers for driver document expiry highlighting. */

export function getExpiryUrgency(dateStr, today = new Date()) {
  if (!dateStr) return 'ok';
  const expiry = new Date(dateStr);
  if (Number.isNaN(expiry.getTime())) return 'ok';

  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfExpiry = new Date(expiry.getFullYear(), expiry.getMonth(), expiry.getDate());
  const diffDays = Math.ceil((startOfExpiry - startOfToday) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'expired';
  if (diffDays <= 7) return 'warning_7';
  if (diffDays <= 14) return 'warning_14';
  if (diffDays <= 30) return 'warning_30';
  return 'ok';
}

export function getExpiryLabel(urgency) {
  switch (urgency) {
    case 'expired':
      return 'Expired';
    case 'warning_7':
      return 'Expires within 7 days';
    case 'warning_14':
      return 'Expires within 14 days';
    case 'warning_30':
      return 'Expires within 30 days';
    default:
      return 'Valid';
  }
}

export const EXPIRY_STYLES = {
  ok: 'border-gray-200 bg-white',
  warning_30: 'border-red-200 bg-red-50',
  warning_14: 'border-red-300 bg-red-50',
  warning_7: 'border-red-400 bg-red-100',
  expired: 'border-red-600 bg-red-200',
};

export const DRIVER_TYPE = {
  EMPLOYEE: 'EMPLOYEE',
  CONTRACTOR: 'CONTRACTOR',
};

export const RATE_ON_JOB = 'Rate on Job';

export const PAY_TYPES = ['Daily', 'Weekly', 'Fortnightly', 'Four Weekly', RATE_ON_JOB];

const PAY_TYPE_API_MAP = {
  Daily: 'DAILY',
  Weekly: 'WEEKLY',
  Fortnightly: 'FORTNIGHTLY',
  'Four Weekly': 'FOUR_WEEKLY',
  'Rate on Job': 'RATE_ON_JOB',
};

const PAY_TYPE_UI_MAP = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  FORTNIGHTLY: 'Fortnightly',
  FOUR_WEEKLY: 'Four Weekly',
  RATE_ON_JOB: 'Rate on Job',
};

export const normalizePayTypeForUI = (value) => PAY_TYPE_UI_MAP[value] || value || 'Weekly';
export const normalizePayTypeForApi = (value) => PAY_TYPE_API_MAP[value] || value;

export const emptyContractorFields = {
  tradingName: '',
  contactName: '',
  address: '',
  tradingAddress: '',
  driversLicenceNumber: '',
  vatRegistered: false,
  vatNumber: '',
  vanRegistration: '',
  vehicleMake: '',
  vehicleModel: '',
  motExpiry: '',
  insuranceExpiry: '',
  goodsInTransitExpiry: '',
  publicLiabilityExpiry: '',
  bankName: '',
  accountName: '',
  sortCode: '',
  accountNumber: '',
  bankReference: '',
  payType: 'Weekly',
  rate: '',
};

export function validateContractorFields(formData) {
  const errors = {};
  if (!formData.tradingName?.trim()) errors.tradingName = 'Trading name is required';
  if (!formData.address?.trim()) errors.address = 'Address is required';
  if (!formData.tradingAddress?.trim()) errors.tradingAddress = 'Trading address is required';
  if (!formData.phone?.trim()) errors.phone = 'Phone is required';
  if (!formData.email?.trim()) errors.email = 'Email is required';
  if (!formData.driversLicenceNumber?.trim()) {
    errors.driversLicenceNumber = "Driver's licence number is required";
  }
  if (formData.vatRegistered && !formData.vatNumber?.trim()) {
    errors.vatNumber = 'VAT number is required when VAT registered';
  }
  if (!formData.vanRegistration?.trim()) {
    errors.vanRegistration = 'Van registration is required';
  }
  if (!formData.motExpiry) errors.motExpiry = 'MOT expiry is required';
  if (!formData.payType) errors.payType = 'Pay type is required';
  if (formData.rate === '' || formData.rate === null || Number(formData.rate) < 0) {
    errors.rate = 'Rate is required';
  }
  return errors;
}

/** Flat contractor fields expected by POST/PUT /api/admin/users (and drivers update). */
export function buildContractorPayload(formData) {
  return {
    driverType: DRIVER_TYPE.CONTRACTOR,
    tradingName: formData.tradingName.trim(),
    contactName: formData.contactName?.trim() || '',
    address: formData.address.trim(),
    tradingAddress: formData.tradingAddress.trim(),
    driverLicenseNumber: formData.driversLicenceNumber.trim(),
    isVatRegistered: !!formData.vatRegistered,
    vatNumber: formData.vatRegistered ? formData.vatNumber.trim() : '',
    vehicleRegistration: formData.vanRegistration.trim(),
    vehicleMake: formData.vehicleMake?.trim() || '',
    vehicleModel: formData.vehicleModel?.trim() || '',
    motExpiry: formData.motExpiry || null,
    insuranceExpiry: formData.insuranceExpiry || null,
    goodsInTransitExpiry: formData.goodsInTransitExpiry || null,
    publicLiabilityExpiry: formData.publicLiabilityExpiry || null,
    bankName: formData.bankName?.trim() || '',
    accountName: formData.accountName?.trim() || '',
    sortCode: formData.sortCode?.trim() || '',
    accountNumber: formData.accountNumber?.trim() || '',
    bankReference: formData.bankReference?.trim() || '',
    payType: normalizePayTypeForApi(formData.payType),
    rate: Number(formData.rate),
  };
}
