/**
 * AAJ TRANSPORT — BOOKING SERVICE LAYER
 * Manages demonstration bookings, localStorage persistence, and future Django API compatibility.
 */

const BookingService = {
  STORAGE_KEY: 'aaj_demo_bookings_v1',

  // Retrieve all demonstration bookings
  async getAllBookings() {
    // 1. Fetch seed bookings from JSON
    let seedBookings = [];
    try {
      const data = await AppConfig.loadData('demo-bookings.json');
      seedBookings = (data && data.bookings) ? data.bookings : [];
    } catch (e) {
      console.warn('[BookingService] Failed to load seed demo bookings:', e);
    }

    // 2. Fetch local demo bookings submitted by user during this session
    let localBookings = [];
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        localBookings = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('[BookingService] Error reading localStorage bookings:', e);
    }

    // Combine local bookings (latest first) and seed bookings
    return [...localBookings, ...seedBookings];
  },

  // Save a new demonstration booking
  async createBooking(bookingData) {
    // Generate realistic demo reference
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const reference = `AAJ-BK-${randomDigits}`;

    const newBooking = {
      id: reference,
      reference: reference,
      customerName: bookingData.customerName || "Demo Customer",
      phone: bookingData.phone || "082 000 0000",
      email: bookingData.email || "demo@example.com",
      suburb: bookingData.suburb || "Paarl Central",
      hasLearnersLicence: bookingData.hasLearnersLicence || "Yes",
      category: bookingData.category || "code-8",
      categoryLabel: bookingData.categoryLabel || "Code 8 (Light Motor Vehicle)",
      packageId: bookingData.packageId || "c8-pkg-10",
      packageName: bookingData.packageName || "10-Lesson Complete Test Package",
      date: bookingData.date || new Date().toISOString().split('T')[0],
      timeSlot: bookingData.timeSlot || "10:15 – 12:15",
      notes: bookingData.notes || "",
      status: "Confirmed (Demo)",
      instructor: bookingData.instructor || "Assigned on Confirmation",
      vehicle: bookingData.vehicle || "Standard Dual-Control Fleet Unit",
      amount: bookingData.samplePrice || "R2,350 (Sample Quote)",
      paymentStatus: "Simulated Deposit Pending",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(newBooking);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('[BookingService] Could not write to localStorage:', e);
    }

    return newBooking;
  },

  // Get a single booking by reference
  async getBookingByRef(ref) {
    const all = await this.getAllBookings();
    return all.find(b => b.reference === ref || b.id === ref) || null;
  },

  // Clear demo bookings back to defaults
  clearDemoBookings() {
    localStorage.removeItem(this.STORAGE_KEY);
  }
};

window.BookingService = BookingService;
