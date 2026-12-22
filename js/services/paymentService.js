/**
 * AAJ TRANSPORT — PAYMENT SERVICE LAYER
 * Provides demonstration transaction records, deposit reconciliations, and EFT states.
 */

const PaymentService = {
  async getTransactions() {
    const data = await AppConfig.loadData('demo-bookings.json');
    return (data && data.payments) ? data.payments : [];
  },

  async getSchoolTransportApplications() {
    const data = await AppConfig.loadData('demo-bookings.json');
    return (data && data.schoolTransportApplications) ? data.schoolTransportApplications : [];
  },

  async getDashboardMetrics() {
    const data = await AppConfig.loadData('demo-bookings.json');
    return (data && data.metrics) ? data.metrics : null;
  }
};

window.PaymentService = PaymentService;
