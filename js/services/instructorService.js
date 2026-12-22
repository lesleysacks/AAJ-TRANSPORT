/**
 * AAJ TRANSPORT — INSTRUCTOR SERVICE LAYER
 * Provides certified instructors, vehicle assignments, and credentials.
 */

const InstructorService = {
  async getInstructors() {
    const data = await AppConfig.loadData('instructors.json');
    return (data && data.instructors) ? data.instructors : [];
  },

  async getInstructorById(id) {
    const list = await this.getInstructors();
    return list.find(i => i.id === id) || null;
  }
};

window.InstructorService = InstructorService;
