import axiosInstance from './axiosInstance';

/**
 * Get driver dashboard data including stats and today's schedule
 * @returns {Promise} Promise with driver dashboard data
 */
export const getDriverDashboard = async () => {
  const response = await axiosInstance.get('/api/driver/dashboard');
  return response.data;
};

/**
 * Get contractor driver dashboard data
 * @returns {Promise} Promise with contractor dashboard payload
 */
export const getContractorDashboard = async () => {
  const response = await axiosInstance.get('/api/driver/contractor/dashboard');
  return response.data;
};

/**
 * Get contractor profile details
 * @returns {Promise} Promise with contractor profile payload
 */
export const getContractorProfile = async () => {
  const response = await axiosInstance.get('/api/driver/contractor/profile');
  return response.data;
};

/**
 * Update contractor profile details
 * @param {object} payload - Editable profile fields (excludes payType/rate)
 * @returns {Promise} Promise with updated profile payload
 */
export const updateContractorProfile = async (payload) => {
  const response = await axiosInstance.put('/api/driver/contractor/profile', payload);
  return response.data;
};

/**
 * Get contractor invoices list
 * @param {{ page?: number, limit?: number, status?: string }} params
 * @returns {Promise} Promise with invoices + pagination
 */
export const getContractorInvoices = async (params = {}) => {
  const response = await axiosInstance.get('/api/driver/contractor/invoices', { params });
  return response.data;
};

/**
 * Generate a contractor invoice
 * @param {{ periodStart?: string, periodEnd?: string }} [payload] - Optional period body
 * @returns {Promise} Promise with created invoice payload
 */
export const generateContractorInvoice = async (payload = {}) => {
  const response = await axiosInstance.post('/api/driver/contractor/invoices/generate', payload);
  return response.data;
};

/**
 * Get driver deliveries by status and date
 * @param {string} status - Delivery status (e.g., 'ALLOCATED')
 * @param {string} startDate - Start date in YYYY-MM-DD format (optional)
 * @returns {Promise} Promise with deliveries data
 */
export const getDriverDeliveries = async (status, startDate) => {
  const params = {};
  if (status) params.status = status;
  if (startDate) params.startDate = startDate;

  const response = await axiosInstance.get('/api/driver/deliveries', {
    params,
  });
  return response.data;
};

/**
 * Respond to a delivery (accept or reject)
 * @param {number} deliveryId - Delivery ID
 * @param {string} action - 'accept' or 'reject'
 * @param {string} reason - Rejection reason (required if action is 'reject')
 * @returns {Promise} Promise with response data
 */
export const respondToDelivery = async (deliveryId, action, reason = null) => {
  const body = { action };
  if (action === 'reject' && reason) {
    body.reason = reason;
  }
  const response = await axiosInstance.post(`/api/driver/deliveries/${deliveryId}/respond`, body);
  return response.data;
};

/**
 * Upload delivery proof (photo[], signature, and notes)
 * @param {number} deliveryId - Delivery ID
 * @param {FormData} formData - FormData containing photo[], signature, receivedBy, and driverNotes
 * @returns {Promise} Promise with upload response data
 */
export const uploadDeliveryProof = async (deliveryId, formData) => {
  const response = await axiosInstance.post(
    `/api/driver/deliveries/${deliveryId}/upload-proof`,
    formData,
    {
      // Do not set Content-Type manually — browser/axios adds boundary for FormData
      timeout: 120000,
    }
  );
  return response.data;
};

/**
 * Complete a delivery
 * POST /api/driver/deliveries/{id}/complete
 * Body: { receivedBy, signatureUrl, photoUrls }
 * @param {number} deliveryId - Delivery ID
 * @param {{ receivedBy: string, signatureUrl?: string, photoUrls?: string[] }} payload
 * @returns {Promise} Promise with completion response data
 */
export const completeDelivery = async (deliveryId, payload) => {
  // Support old call style: completeDelivery(id, 'name')
  const body =
    typeof payload === 'string'
      ? { receivedBy: payload }
      : {
          receivedBy: payload.receivedBy,
          signatureUrl: payload.signatureUrl || '',
          photoUrls: Array.isArray(payload.photoUrls) ? payload.photoUrls : [],
        };

  const response = await axiosInstance.post(
    `/api/driver/deliveries/${deliveryId}/complete`,
    body
  );
  return response.data;
};

/**
 * Submit delivery feedback / comments
 * POST /api/driver/deliveries/{id}/feedback
 * Body: { comments }
 * @param {number} deliveryId - Delivery ID
 * @param {{ comments: string }} payload
 * @returns {Promise} Promise with feedback response data
 */
export const submitDeliveryFeedback = async (deliveryId, payload) => {
  const response = await axiosInstance.post(
    `/api/driver/deliveries/${deliveryId}/feedback`,
    payload
  );
  return response.data;
};

// Driver Availability
export const getDriverAvailability = async () => {
  const response = await axiosInstance.get('/api/driver/availability');
  return response.data;
};

export const createDriverAvailability = async (data) => {
  const response = await axiosInstance.post('/api/driver/availability', data);
  return response.data;
};

export const updateDriverAvailability = async (id, data) => {
  const response = await axiosInstance.put(`/api/driver/availability/${id}`, data);
  return response.data;
};

export const deleteDriverAvailability = async (id) => {
  const response = await axiosInstance.delete(`/api/driver/availability/${id}`);
  return response.data;
};

// Admin: get all drivers' availability
export const getAdminDriverAvailability = async () => {
  const response = await axiosInstance.get('/api/admin/driver-availability');
  return response.data;
};

// Admin: get a specific driver's availability
export const getAdminDriverAvailabilityById = async (driverId) => {
  const response = await axiosInstance.get(`/api/admin/drivers/${driverId}/availability`);
  return response.data;
};
