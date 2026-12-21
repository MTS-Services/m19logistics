import { useEffect, useState } from 'react';
import {
  Building,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  Phone,
  PoundSterling,
  Truck,
  User,
  X,
} from 'lucide-react';
import axiosInstance from '../../../../../services/axiosInstance';
import { normalizePayTypeForUI } from '../../components/driverTypeUtils';

const display = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatMoney = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  if (Number.isNaN(num)) return String(value);
  return `£${num.toFixed(2)}`;
};

const Field = ({ label, value, icon: Icon }) => (
  <div className="flex items-start gap-2.5">
    {Icon && (
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-teal-50">
        <Icon className="h-4 w-4 text-teal-700" />
      </span>
    )}
    <div className="min-w-0">
      <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">{label}</p>
      <p className="mt-1 text-base font-semibold text-slate-800 wrap-break-word">{display(value)}</p>
    </div>
  </div>
);

const FormField = ({ label, value, icon: Icon, multiline = false, className = '' }) => (
  <div className={className}>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div
      className={`mt-1 flex w-full gap-2 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-base leading-6 text-slate-800 ${
        multiline ? 'min-h-[4.5rem] items-start' : 'min-h-[2.5rem] items-center'
      }`}
    >
      {Icon && (
        <Icon
          className={`h-4 w-4 shrink-0 text-teal-600 ${multiline ? 'mt-0.5' : ''}`}
        />
      )}
      <span className="min-w-0 leading-6 wrap-break-word">{display(value)}</span>
    </div>
  </div>
);

const Section = ({ title, icon: Icon, children }) => (
  <div className="rounded-lg border border-teal-100 bg-white p-4 shadow-sm">
    <h3 className="mb-3 flex items-center gap-2 border-b border-teal-100 pb-2 text-base font-semibold text-teal-800">
      {Icon && <Icon className="h-5 w-5 text-teal-600" />}
      {title}
    </h3>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
  </div>
);

const roleLabel = (role) => {
  const key = (role || '').toString().toUpperCase();
  if (key === 'ADMIN') return 'Administrator';
  if (key === 'DRIVER') return 'Driver';
  if (key === 'MANAGER') return 'Area Manager';
  if (key === 'CUSTOMER') return 'Customer';
  return role || '—';
};

const UserDetailsModal = ({ userId, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return undefined;

    let cancelled = false;

    const loadUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get(`/api/admin/users/${userId}`);
        if (cancelled) return;
        const data = response.data?.data || response.data;
        if (!data || typeof data !== 'object') {
          throw new Error('User details not found');
        }
        setUser(Array.isArray(data) ? data.find((item) => item.id === userId) || data[0] : data);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || err.message || 'Failed to load user details');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadUser();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const profile = user?.driverProfile || {};
  const vehicle = profile.vehicle || user?.vehicle || {};
  const bank = profile.bank || user?.bank || {};
  const payStructure = profile.payStructure || user?.payStructure || {};
  const customer = user?.customerProfile || {};
  const isDriver = (user?.role || '').toString().toUpperCase() === 'DRIVER';
  const isContractor =
    (profile.driverType || user?.driverType || '').toString().toUpperCase() === 'CONTRACTOR';
  const isCustomer = (user?.role || '').toString().toUpperCase() === 'CUSTOMER';

  const driverField = (flatKey, nestedValue) =>
    profile[flatKey] ?? user?.[flatKey] ?? nestedValue ?? '';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-xl">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2 className="text-2xl font-semibold text-teal-900">User Details</h2>
            {user && (
              <p className="mt-1 text-base font-medium text-teal-700">
                {user.fullName || user.username || user.email}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex min-h-[200px] items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
            </div>
          ) : error ? (
            <p className="text-center text-sm text-red-600">{error}</p>
          ) : user ? (
            <div className="space-y-4">
              <Section title="Account" icon={User}>
                <FormField label="Full Name" value={user.fullName} />
                <FormField label="Username" value={user.username} />
                <FormField label="Email" value={user.email} icon={Mail} />
                <FormField label="Phone" value={user.phone} icon={Phone} />
                <FormField label="Role" value={roleLabel(user.role)} />
                <FormField label="Status" value={user.isActive ? 'Active' : 'Inactive'} />
                {isDriver && (
                  <FormField
                    label="Driver Type"
                    value={isContractor ? 'Contractor' : profile.driverType || 'Employee'}
                  />
                )}
              </Section>

              {isCustomer && (
                <Section title="Customer Details" icon={Building}>
                  <Field label="Store Name" value={customer.storeName} />
                  <Field label="Depot Address" value={customer.depotAddress} icon={MapPin} />
                  <Field label="Pricing Tier" value={customer.pricingTier?.name} />
                  <Field label="Custom Base Price" value={formatMoney(customer.customBasePrice)} />
                  <Field label="CC Email" value={customer.ccEmail} icon={Mail} />
                </Section>
              )}

              {isDriver && !isContractor && (
                <Section title="Driver Details" icon={Truck}>
                  <Field label="Address" value={profile.address} icon={MapPin} />
                  <Field label="Licence Number" value={profile.driverLicenseNumber} />
                  <Field label="Vehicle Registration" value={profile.vehicleRegistration} />
                </Section>
              )}

              {isContractor && (
                <>
                  <Section title="Personal Details" icon={User}>
                    <FormField label="Trading Name" value={driverField('tradingName')} />
                    <FormField label="Contact Name" value={driverField('contactName')} />
                    <FormField
                      label="Address"
                      value={driverField('address')}
                      icon={MapPin}
                      multiline
                      className="sm:col-span-2"
                    />
                    <FormField
                      label="Trading Address"
                      value={driverField('tradingAddress')}
                      icon={MapPin}
                      multiline
                      className="sm:col-span-2"
                    />
                    <FormField
                      label="Licence Number"
                      value={
                        driverField('driverLicenseNumber') ||
                        driverField('driversLicenceNumber')
                      }
                    />
                    <FormField
                      label="VAT Registered"
                      value={!!(profile.isVatRegistered ?? user?.isVatRegistered ?? profile.vatRegistered)}
                    />
                    {(profile.isVatRegistered ?? user?.isVatRegistered ?? profile.vatRegistered) && (
                      <FormField label="VAT Number" value={driverField('vatNumber')} />
                    )}
                  </Section>

                  <Section title="Vehicle Details" icon={Truck}>
                    <Field
                      label="Van Registration"
                      value={driverField('vehicleRegistration', vehicle.vanRegistration)}
                    />
                    <Field label="Make" value={driverField('vehicleMake', vehicle.make)} />
                    <Field label="Model" value={driverField('vehicleModel', vehicle.model)} />
                    <Field
                      label="MOT Expiry"
                      value={formatDate(driverField('motExpiry', vehicle.motExpiry))}
                    />
                    <Field
                      label="Insurance Expiry"
                      value={formatDate(driverField('insuranceExpiry', vehicle.insuranceExpiry))}
                    />
                    <Field
                      label="Goods In Transit Expiry"
                      value={formatDate(
                        driverField('goodsInTransitExpiry', vehicle.goodsInTransitExpiry)
                      )}
                    />
                    <Field
                      label="Public Liability Expiry"
                      value={formatDate(
                        driverField('publicLiabilityExpiry', vehicle.publicLiabilityExpiry)
                      )}
                    />
                  </Section>

                  <Section title="Bank Details" icon={Landmark}>
                    <Field label="Bank Name" value={driverField('bankName', bank.bankName)} />
                    <Field
                      label="Account Name"
                      value={driverField('accountName', bank.accountName)}
                    />
                    <Field label="Sort Code" value={driverField('sortCode', bank.sortCode)} />
                    <Field
                      label="Account Number"
                      value={driverField('accountNumber', bank.accountNumber)}
                    />
                    <Field
                      label="Reference"
                      value={driverField('bankReference', bank.reference)}
                    />
                  </Section>

                  <Section title="Pay Structure" icon={PoundSterling}>
                    <Field
                      label="Pay Type"
                      value={normalizePayTypeForUI(
                        profile.payType || payStructure.payType || user.payType
                      )}
                    />
                    <Field
                      label="Rate"
                      value={formatMoney(profile.rate ?? payStructure.rate ?? user.rate)}
                    />
                  </Section>
                </>
              )}
            </div>
          ) : null}
        </div>

        <div className="flex justify-end border-t border-gray-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsModal;
