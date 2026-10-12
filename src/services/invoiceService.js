import axiosInstance from './axiosInstance';
import { ENDPOINT } from './httpEndpoint';

// Get all invoices with optional filters
export const getAllInvoices = async (params = {}) => {
  const response = await axiosInstance.get(ENDPOINT.API.INVOICE.GET_ALL, { params });
  return response.data;
};

// Get invoice by ID
export const getInvoiceById = async (id) => {
  const response = await axiosInstance.get(ENDPOINT.API.INVOICE.GET_BY_ID(id));
  return response.data;
};

// Export invoice as PDF
export const exportInvoicePDF = async (id) => {
  const response = await axiosInstance.get(ENDPOINT.API.INVOICE.EXPORT_PDF(id), {
    responseType: 'blob', // Important for file download
  });
  return response;
};

// ====== Admin Invoice Management ======

// Get all invoices (Admin)
export const getAllAdminInvoices = async (params = {}) => {
  const response = await axiosInstance.get(ENDPOINT.API.ADMIN_INVOICE.GET_ALL, { params });
  return response.data;
};

// Get invoice by ID (Admin)
export const getAdminInvoiceById = async (id) => {
  const response = await axiosInstance.get(ENDPOINT.API.ADMIN_INVOICE.GET_BY_ID(id));
  return response.data;
};

// Create new invoice (Admin)
export const createAdminInvoice = async (invoiceData) => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_INVOICE.CREATE, invoiceData);
  return response.data;
};

// Generate invoices for all customers in a week range (Admin)
export const generateAllAdminInvoices = async ({ weekStartDate, weekEndDate }) => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_INVOICE.GENERATE_ALL, {
    weekStartDate,
    weekEndDate,
  });
  return response.data;
};

// Update invoice (Admin)
export const updateAdminInvoice = async (id, invoiceData) => {
  const response = await axiosInstance.put(ENDPOINT.API.ADMIN_INVOICE.UPDATE(id), invoiceData);
  return response.data;
};

// Delete invoice (Admin)
export const deleteAdminInvoice = async (id) => {
  const response = await axiosInstance.delete(ENDPOINT.API.ADMIN_INVOICE.DELETE(id));
  return response.data;
};

// Export invoice as PDF (Admin)
export const exportAdminInvoicePDF = async (id) => {
  const response = await axiosInstance.get(ENDPOINT.API.ADMIN_INVOICE.EXPORT_PDF(id), {
    responseType: 'blob',
  });
  return response;
};

// Send invoice email (Admin)
export const sendAdminInvoiceEmail = async (id, emailData = {}) => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_INVOICE.SEND_EMAIL(id), emailData);
  return response.data;
};

// Update invoice status (Admin)
export const updateAdminInvoiceStatus = async (id, status) => {
  const response = await axiosInstance.patch(ENDPOINT.API.ADMIN_INVOICE.UPDATE_STATUS(id), {
    status,
  });
  return response.data;
};

// Mark invoice as paid (Admin)
export const markAdminInvoicePaid = async (id, isPaid = true) => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_INVOICE.MARK_PAID(id), { isPaid });
  return response.data;
};

// Send payment reminders to all unpaid invoice customers (Admin)
export const sendAdminInvoiceReminders = async () => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_INVOICE.SEND_REMINDERS);
  return response.data;
};

// ====== Admin Contractor Invoice Management ======

export const getAdminContractorInvoices = async (params = {}) => {
  const response = await axiosInstance.get(ENDPOINT.API.ADMIN_CONTRACTOR_INVOICE.GET_ALL, {
    params,
  });
  return response.data;
};

export const markAdminContractorInvoicePaid = async (id) => {
  const response = await axiosInstance.post(ENDPOINT.API.ADMIN_CONTRACTOR_INVOICE.MARK_PAID(id));
  return response.data;
};

/**
 * Export contractor invoice PDF by invoice number
 * GET /api/driver/contractor/invoices/number/:invoiceNumber/export/pdf
 */
export const exportContractorInvoicePDFByNumber = async (invoiceNumber) => {
  const response = await axiosInstance.get(
    `/api/driver/contractor/invoices/number/${encodeURIComponent(invoiceNumber)}/export/pdf`,
    { responseType: 'blob' }
  );
  return response;
};

/**
 * Delete contractor invoice by id
 * DELETE /api/driver/contractor/invoices/:invoiceId
 */
export const deleteContractorInvoice = async (invoiceId) => {
  const response = await axiosInstance.delete(`/api/driver/contractor/invoices/${invoiceId}`);
  return response.data;
};
