/**
 * AAJ TRANSPORT — CUSTOMER SERVICE LAYER
 * Manages demonstration student profile, progress metrics, and upcoming lessons.
 */

const CustomerService = {
  // Returns demo customer portal data
  async getStudentProfile() {
    return {
      id: "STU-7049",
      name: "Lerato Daniels",
      email: "lerato.d@example.com",
      phone: "+27 (0)73 444 8765",
      suburb: "Northern Paarl, Western Cape",
      enrolledTrack: "Code 10 (Class C1 Commercial)",
      package: "12-Lesson Commercial Master Pack",
      primaryInstructor: "Thabo Ndlovu",
      assignedVehicle: "Code 10 Training Unit 1 (Rigid Truck)",
      testBookingDate: "Scheduled: 24 November 2026 (Paarl DLTC)",
      metrics: {
        totalHoursBooked: 12,
        hoursCompleted: 8,
        hoursRemaining: 4,
        k53ReadinessScore: 82 // percentage
      },
      upcomingLessons: [
        {
          id: "LES-09",
          date: "04 Nov 2026",
          day: "04",
          month: "NOV",
          time: "10:15 – 12:15",
          focus: "Air Brake Bleed Routine & Reverse Alley Docking",
          instructor: "Thabo Ndlovu",
          location: "AAJ Paarl Training Grounds (Yard Area 2)"
        },
        {
          id: "LES-10",
          date: "08 Nov 2026",
          day: "08",
          month: "NOV",
          time: "14:00 – 16:00",
          focus: "Paarl Arterial Road Navigation & Incline Pull-Away",
          instructor: "Thabo Ndlovu",
          location: "Paarl Central / R45 Route"
        }
      ],
      lessonHistory: [
        { lessonNumber: 1, date: "12 Oct 2026", topic: "Pre-Trip Inspection & Cockpit Drill", instructor: "Thabo Ndlovu", score: "Competent (95%)" },
        { lessonNumber: 2, date: "15 Oct 2026", topic: "Straight Reverse & Mirror Checks", instructor: "Thabo Ndlovu", score: "Competent (88%)" },
        { lessonNumber: 3, date: "18 Oct 2026", topic: "Left-Hand Alley Docking Drill", instructor: "Thabo Ndlovu", score: "Needs Practice (75%)" },
        { lessonNumber: 4, date: "22 Oct 2026", topic: "Alley Docking Mastery & Stopping Line", instructor: "Thabo Ndlovu", score: "Competent (90%)" },
        { lessonNumber: 5, date: "25 Oct 2026", topic: "Incline Start & Handbrake Balance", instructor: "Thabo Ndlovu", score: "Competent (85%)" },
        { lessonNumber: 6, date: "28 Oct 2026", topic: "Urban Traffic Integration (Paarl Main Rd)", instructor: "Thabo Ndlovu", score: "Competent (88%)" }
      ],
      billingSummary: {
        totalCourseFee: "R4,300.00",
        amountPaid: "R2,150.00 (50% Deposit)",
        balanceDue: "R2,150.00",
        paymentMethod: "EFT (Capitec Bank)",
        receiptNumber: "AAJ-RCPT-2026-4091"
      }
    };
  }
};

window.CustomerService = CustomerService;
