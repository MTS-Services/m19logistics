import { FileText } from 'lucide-react';
import { formatMoney } from '../../contractorDummyData';
import RateIncludesVatNote from '../../../../../components/RateIncludesVatNote';
import InvoiceIncludesVatNote from '../../../../../components/InvoiceIncludesVatNote';

const formatPayType = (payType) => {
  if (!payType) return '—';
  return payType
    .toString()
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

const InvoiceSummary = ({ profile, jobsCount, total, submitting }) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-4 lg:self-start">
      <div className="mb-4 flex items-center gap-2">
        <FileText className="h-5 w-5 text-teal-600" />
        <h2 className="text-lg font-bold text-gray-900">Summary</h2>
      </div>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-gray-600">Pay Type</dt>
          <dd className="font-medium text-gray-900">{formatPayType(profile.payType)}</dd>
        </div>
        {/* <div className="flex justify-between">
          <dt className="text-gray-600">Jobs</dt>
          <dd className="font-medium text-gray-900">{jobsCount}</dd>
        </div> */}
        <div className="flex justify-between">
          <dt className="text-gray-600">Rate</dt>
          <dd className="text-right font-medium text-gray-900">
            {formatMoney(profile.rate)}
            <RateIncludesVatNote className="mt-0.5 text-xs font-normal text-gray-500" />
          </dd>
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-3">
          <dt className="text-gray-600">Total</dt>
          <dd className="text-right font-semibold text-gray-900">
            {formatMoney(total)}
            <InvoiceIncludesVatNote className="mt-0.5 text-xs font-normal text-gray-500" />
          </dd>
        </div>
     
      </dl>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-60"
      >
        <FileText className="h-4 w-4" />
        {submitting ? 'Generating...' : 'Generate & Submit'}
      </button>
      <p className="mt-3 text-center text-xs text-gray-500">
        Status will be Outstanding until Admin marks Paid
      </p>
    </div>
  );
};

export default InvoiceSummary;
