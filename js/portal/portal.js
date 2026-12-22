/**
 * AAJ TRANSPORT — CUSTOMER PORTAL PREVIEW CONTROLLER
 * Renders student dashboard, upcoming lessons, K53 readiness score, and receipt preview.
 */

const CustomerPortal = {
  async init() {
    try {
      const student = await CustomerService.getStudentProfile();
      this.renderProfile(student);
      this.renderMetrics(student.metrics);
      this.renderUpcomingLessons(student.upcomingLessons);
      this.renderHistory(student.lessonHistory);
      this.renderBilling(student.billingSummary);
    } catch (e) {
      console.error('[CustomerPortal] Error initializing portal:', e);
    }
  },

  renderProfile(student) {
    const nameEl = document.getElementById('portal-student-name');
    const trackEl = document.getElementById('portal-student-track');
    const instructorEl = document.getElementById('portal-student-instructor');
    const testDateEl = document.getElementById('portal-student-test-date');

    if (nameEl) nameEl.textContent = student.name;
    if (trackEl) trackEl.textContent = `${student.enrolledTrack} • ${student.suburb}`;
    if (instructorEl) instructorEl.textContent = `Assigned Instructor: ${student.primaryInstructor} (${student.assignedVehicle})`;
    if (testDateEl) testDateEl.textContent = student.testBookingDate;
  },

  renderMetrics(m) {
    if (!m) return;
    const bookedEl = document.getElementById('portal-metric-booked');
    const completedEl = document.getElementById('portal-metric-completed');
    const remainingEl = document.getElementById('portal-metric-remaining');
    const readinessEl = document.getElementById('portal-metric-readiness');
    const barFillEl = document.getElementById('portal-readiness-fill');

    if (bookedEl) bookedEl.textContent = `${m.totalHoursBooked} hrs`;
    if (completedEl) completedEl.textContent = `${m.hoursCompleted} hrs`;
    if (remainingEl) remainingEl.textContent = `${m.hoursRemaining} hrs`;
    if (readinessEl) readinessEl.textContent = `${m.k53ReadinessScore}%`;
    if (barFillEl) barFillEl.style.width = `${m.k53ReadinessScore}%`;
  },

  renderUpcomingLessons(lessons) {
    const container = document.getElementById('portal-upcoming-container');
    if (!container || !lessons) return;

    container.innerHTML = lessons.map(l => `
      <div class="upcoming-lesson-item">
        <div class="lesson-date-box">
          <span class="lesson-date-day">${l.day}</span>
          <span class="lesson-date-mon">${l.month}</span>
        </div>
        <div class="lesson-details">
          <h4>${l.focus}</h4>
          <p>⏰ ${l.time} &nbsp;|&nbsp; 📍 ${l.location}</p>
          <p>👨‍🏫 Instructor: <strong>${l.instructor}</strong></p>
        </div>
        <div>
          <button class="btn btn-outline-navy btn-sm" onclick="alert('Demo Notice: Rescheduling will be available upon Django backend deployment.')">Reschedule</button>
        </div>
      </div>
    `).join('');
  },

  renderHistory(history) {
    const tbody = document.getElementById('portal-history-tbody');
    if (!tbody || !history) return;

    tbody.innerHTML = history.map(h => `
      <tr>
        <td><strong>Lesson #${h.lessonNumber}</strong></td>
        <td>${h.date}</td>
        <td>${h.topic}</td>
        <td>${h.instructor}</td>
        <td><span class="badge badge-success">${h.score}</span></td>
      </tr>
    `).join('');
  },

  renderBilling(billing) {
    if (!billing) return;
    const feeEl = document.getElementById('billing-total-fee');
    const paidEl = document.getElementById('billing-paid');
    const dueEl = document.getElementById('billing-balance-due');
    const methodEl = document.getElementById('billing-method');
    const rcptEl = document.getElementById('billing-rcpt-num');

    if (feeEl) feeEl.textContent = billing.totalCourseFee;
    if (paidEl) paidEl.textContent = billing.amountPaid;
    if (dueEl) dueEl.textContent = billing.balanceDue;
    if (methodEl) methodEl.textContent = billing.paymentMethod;
    if (rcptEl) rcptEl.textContent = billing.receiptNumber;
  }
};

window.CustomerPortal = CustomerPortal;
