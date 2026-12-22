/**
 * AAJ TRANSPORT — MANAGEMENT DASHBOARD DEMO CONTROLLER
 * Comprehensive administration control center with tab switching, live booking synchronization,
 * search filters, fleet & instructor registries, and SVG reports.
 */

const ManagementDashboard = {
  currentTab: 'overview',
  allBookings: [],
  filteredBookings: [],

  async init() {
    this.bindTabNavigation();
    await this.loadAllData();
    this.bindSearchAndFilters();
    this.renderOverview();
  },

  bindTabNavigation() {
    const navButtons = document.querySelectorAll('.dash-nav-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        this.switchTab(targetTab);
      });
    });
  },

  switchTab(tabId) {
    this.currentTab = tabId;

    // Update active nav button
    document.querySelectorAll('.dash-nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });

    // Update active pane
    document.querySelectorAll('.dash-pane').forEach(p => {
      p.classList.toggle('active', p.id === `pane-${tabId}`);
    });

    // Refresh content for active tab
    if (tabId === 'overview') this.renderOverview();
    if (tabId === 'bookings') this.renderBookingsTable();
    if (tabId === 'fleet') this.renderFleetTab();
    if (tabId === 'instructors') this.renderInstructorsTab();
    if (tabId === 'transport') this.renderSchoolTransportTab();
    if (tabId === 'payments') this.renderPaymentsTab();
    if (tabId === 'reports') this.renderReportsTab();
  },

  async loadAllData() {
    this.allBookings = await BookingService.getAllBookings();
    this.filteredBookings = [...this.allBookings];
  },

  bindSearchAndFilters() {
    const searchInput = document.getElementById('dash-booking-search');
    const categorySelect = document.getElementById('dash-booking-category-filter');
    const statusSelect = document.getElementById('dash-booking-status-filter');

    const applyFilters = () => {
      const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
      const cat = categorySelect ? categorySelect.value : 'all';
      const stat = statusSelect ? statusSelect.value : 'all';

      this.filteredBookings = this.allBookings.filter(b => {
        const matchesQuery = !q || 
          b.customerName.toLowerCase().includes(q) || 
          b.reference.toLowerCase().includes(q) ||
          b.phone.includes(q);
        const matchesCategory = (cat === 'all') || (b.category === cat);
        const matchesStatus = (stat === 'all') || (b.status.toLowerCase().includes(stat.toLowerCase()));

        return matchesQuery && matchesCategory && matchesStatus;
      });

      this.renderBookingsTable();
    };

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (categorySelect) categorySelect.addEventListener('change', applyFilters);
    if (statusSelect) statusSelect.addEventListener('change', applyFilters);
  },

  renderOverview() {
    // Calculate live overview counts
    const totalBookings = this.allBookings.length;
    const pendingCount = this.allBookings.filter(b => b.status.toLowerCase().includes('pending')).length;
    const confirmedCount = this.allBookings.filter(b => b.status.toLowerCase().includes('confirmed')).length;

    const elTotal = document.getElementById('kpi-total-bookings');
    const elConfirmed = document.getElementById('kpi-upcoming-lessons');
    const elPending = document.getElementById('kpi-pending-enquiries');
    const elFleet = document.getElementById('kpi-fleet-count');

    if (elTotal) elTotal.textContent = totalBookings;
    if (elConfirmed) elConfirmed.textContent = confirmedCount;
    if (elPending) elPending.textContent = pendingCount;
    if (elFleet) elFleet.textContent = "4 C10 + 1 C14";

    // Populate recent bookings table on overview
    const recentTbody = document.getElementById('dash-overview-recent-tbody');
    if (recentTbody) {
      const recents = this.allBookings.slice(0, 5);
      recentTbody.innerHTML = recents.map(b => `
        <tr>
          <td><strong style="color:var(--navy);">${b.reference}</strong></td>
          <td>${b.customerName}</td>
          <td><span class="badge ${b.category === 'code-14' ? 'badge-gold' : 'badge-navy'}">${b.categoryLabel}</span></td>
          <td>${b.date}</td>
          <td><span class="status-pill ${b.status.includes('Confirmed') ? 'status-confirmed' : 'status-pending'}">${b.status}</span></td>
          <td>
            <button class="btn btn-navy btn-sm" onclick="ManagementDashboard.viewBookingDetails('${b.reference}')">Details</button>
          </td>
        </tr>
      `).join('');
    }
  },

  renderBookingsTable() {
    const tbody = document.getElementById('dash-bookings-full-tbody');
    const countEl = document.getElementById('dash-bookings-count');
    if (countEl) countEl.textContent = `Showing ${this.filteredBookings.length} of ${this.allBookings.length} records`;

    if (!tbody) return;

    if (this.filteredBookings.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding:2.5rem;">No matching demonstration bookings found.</td></tr>`;
      return;
    }

    tbody.innerHTML = this.filteredBookings.map(b => `
      <tr>
        <td><strong style="color:var(--navy);">${b.reference}</strong></td>
        <td>
          <div style="font-weight:700;">${b.customerName}</div>
          <div style="font-size:0.775rem; color:var(--charcoal-muted);">${b.phone} • ${b.suburb}</div>
        </td>
        <td><span class="badge ${b.category === 'code-14' ? 'badge-gold' : 'badge-navy'}">${b.categoryLabel}</span></td>
        <td>
          <div>${b.date}</div>
          <div style="font-size:0.775rem; color:var(--charcoal-muted);">${b.timeSlot}</div>
        </td>
        <td>${b.packageName}</td>
        <td><span class="status-pill ${b.status.includes('Confirmed') ? 'status-confirmed' : 'status-pending'}">${b.status}</span></td>
        <td>
          <button class="btn btn-navy btn-sm" onclick="ManagementDashboard.viewBookingDetails('${b.reference}')">View</button>
        </td>
      </tr>
    `).join('');
  },

  async renderFleetTab() {
    const container = document.getElementById('dash-fleet-grid');
    if (!container) return;

    const vehicles = await FleetService.getVehicles('all');
    container.innerHTML = vehicles.map(v => `
      <div class="dash-card">
        <div class="dash-card-header">
          <div>
            <span class="badge ${v.category === 'code-14' ? 'badge-gold' : 'badge-navy'}">${v.categoryLabel}</span>
            <h3 style="margin-top:0.4rem;">${v.name}</h3>
          </div>
          <span class="status-pill status-confirmed">Active In Fleet</span>
        </div>
        <div class="dash-card-body">
          <p style="font-size:0.875rem; color:var(--charcoal-light); margin-bottom:1rem;">${v.description}</p>
          <div class="alert alert-info" style="font-size:0.8rem; padding:0.6rem 0.8rem; margin-bottom:1rem;">
            🛡️ <strong>Fleet Status:</strong> ${v.verificationStatus}
          </div>
          <ul class="vehicle-specs-list" style="margin-bottom:0;">
            <li><span class="spec-label">Capacity / Class:</span> <span class="spec-val">${v.specs.capacity}</span></li>
            <li><span class="spec-label">Transmission:</span> <span class="spec-val">${v.specs.transmission}</span></li>
            <li><span class="spec-label">Brakes:</span> <span class="spec-val">${v.specs.braking}</span></li>
            <li><span class="spec-label">Purpose:</span> <span class="spec-val">${v.specs.purpose}</span></li>
          </ul>
        </div>
      </div>
    `).join('');
  },

  async renderInstructorsTab() {
    const container = document.getElementById('dash-instructors-grid');
    if (!container) return;

    const instructors = await InstructorService.getInstructors();
    container.innerHTML = instructors.map(i => `
      <div class="dash-card">
        <div class="dash-card-header">
          <div>
            <h3>${i.name}</h3>
            <span class="text-gold font-bold" style="font-size:0.85rem;">${i.role}</span>
          </div>
          <span class="status-pill status-confirmed">Available</span>
        </div>
        <div class="dash-card-body">
          <p style="font-size:0.875rem; margin-bottom:1rem;">${i.bio}</p>
          <div style="font-size:0.825rem; margin-bottom:0.75rem;">
            <strong>Assigned Fleet:</strong> ${i.assignedVehicle}
          </div>
          <div style="font-size:0.825rem; margin-bottom:1rem;">
            <strong>Demonstration Schedule:</strong> ${i.availability}
          </div>
          <div class="cert-tags">
            ${i.certifications.map(c => `<span class="cert-pill">${c}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  },

  async renderSchoolTransportTab() {
    const tbody = document.getElementById('dash-transport-tbody');
    if (!tbody) return;

    const apps = await PaymentService.getSchoolTransportApplications();
    tbody.innerHTML = apps.map(a => `
      <tr>
        <td><strong>${a.id}</strong></td>
        <td>
          <div style="font-weight:700;">${a.parentName}</div>
          <div style="font-size:0.775rem; color:var(--charcoal-muted);">${a.phone} • ${a.email}</div>
        </td>
        <td>${a.school}</td>
        <td>${a.pickupSuburb}</td>
        <td>
          <div>${a.learnerInfo}</div>
          <div style="font-size:0.75rem; color:var(--charcoal-muted);">${a.requirements}</div>
        </td>
        <td><span class="status-pill ${a.status.includes('Approved') ? 'status-confirmed' : 'status-pending'}">${a.status}</span></td>
      </tr>
    `).join('');
  },

  async renderPaymentsTab() {
    const tbody = document.getElementById('dash-payments-tbody');
    if (!tbody) return;

    const txs = await PaymentService.getTransactions();
    tbody.innerHTML = txs.map(t => `
      <tr>
        <td><strong>${t.txId}</strong></td>
        <td><strong style="color:var(--navy);">${t.bookingRef}</strong></td>
        <td>${t.customerName}</td>
        <td><strong style="color:var(--gold-dark);">${t.amount}</strong></td>
        <td>${t.method}</td>
        <td>${t.date}</td>
        <td><span class="status-pill status-confirmed">${t.status}</span></td>
      </tr>
    `).join('');
  },

  async renderReportsTab() {
    const metrics = await PaymentService.getDashboardMetrics();
    if (!metrics || !metrics.monthlyTrainingHoursDemo) return;

    const chartWrap = document.getElementById('dash-monthly-chart');
    if (!chartWrap) return;

    // Render CSS bar chart columns
    chartWrap.innerHTML = metrics.monthlyTrainingHoursDemo.map(m => {
      // Normalize max height based on 130 hrs
      const h8 = Math.round((m.code8 / 130) * 160);
      const h10 = Math.round((m.code10 / 130) * 160);
      const h14 = Math.round((m.code14 / 130) * 160);

      return `
        <div class="chart-bar-group">
          <div class="chart-bars-wrap">
            <div class="bar-code8" style="height:${h8}px;" title="Code 8: ${m.code8} hrs"></div>
            <div class="bar-code10" style="height:${h10}px;" title="Code 10: ${m.code10} hrs"></div>
            <div class="bar-code14" style="height:${h14}px;" title="Code 14: ${m.code14} hrs"></div>
          </div>
          <div class="chart-label">${m.month}</div>
        </div>
      `;
    }).join('');
  },

  viewBookingDetails(ref) {
    const booking = this.allBookings.find(b => b.reference === ref);
    if (!booking) return;

    const modal = document.getElementById('dash-details-modal');
    if (!modal) return;

    document.getElementById('dash-modal-ref').textContent = booking.reference;
    document.getElementById('dash-modal-customer').textContent = `${booking.customerName} (${booking.phone})`;
    document.getElementById('dash-modal-category').textContent = booking.categoryLabel;
    document.getElementById('dash-modal-package').textContent = booking.packageName;
    document.getElementById('dash-modal-datetime').textContent = `${booking.date} at ${booking.timeSlot}`;
    document.getElementById('dash-modal-instructor').textContent = booking.instructor || "To be scheduled";
    document.getElementById('dash-modal-vehicle').textContent = booking.vehicle || "Assigned by Fleet Manager";
    document.getElementById('dash-modal-amount').textContent = booking.amount || "N/A";
    document.getElementById('dash-modal-status').textContent = booking.status;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeDetailsModal() {
    const modal = document.getElementById('dash-details-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

window.ManagementDashboard = ManagementDashboard;
