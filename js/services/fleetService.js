/**
 * AAJ TRANSPORT — FLEET SERVICE LAYER
 * Provides vehicle catalog, category filtering, and status checks.
 */

const FleetService = {
  async getVehicles(categoryFilter = 'all') {
    const data = await AppConfig.loadData('fleet.json');
    if (!data || !data.vehicles) return [];
    if (!categoryFilter || categoryFilter === 'all') {
      return data.vehicles;
    }
    return data.vehicles.filter(v => v.category === categoryFilter);
  },

  async getVehicleById(id) {
    const vehicles = await this.getVehicles('all');
    return vehicles.find(v => v.id === id) || null;
  },

  async getFleetSummary() {
    const data = await AppConfig.loadData('fleet.json');
    return data ? data.fleetSummary : null;
  }
};

window.FleetService = FleetService;
