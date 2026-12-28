import type {
  ContactSubmissionPayload,
  PortalSnapshot,
  SubmissionResult,
  TelecomPortalService,
} from "./types";

/**
 * Demonstration snapshot used exclusively for UI preview.
 * Contains NO real customer credentials, balances, or payment integrations.
 *
 * Required production endpoints:
 * - GET  /api/portal/me
 * - PATCH /api/portal/profile
 * - GET  /api/portal/usage
 * - GET  /api/portal/invoices
 * - POST /api/portal/payments/intent
 * - PATCH /api/portal/preferences
 * - POST /api/contact
 * - POST /api/auth/login | /api/auth/register | /api/auth/forgot-password
 * - GET  /api/coverage?query=...
 */
export const DEMO_PORTAL_SNAPSHOT: PortalSnapshot = {
  isDemoData: true,
  profile: {
    id: "DEMO-ACCT-1048",
    firstName: "Amina",
    lastName: "Laurent",
    email: "demo.customer@sairflex.example",
    mobileNumber: "+674 555 0198",
    accountType: "Postpaid",
    status: "Active",
    addressDistrict: "Yaren",
    postalCode: "N/A (Yaren District)",
    memberSince: "Sample Profile",
  },
  balanceMur: 0,
  subscriptions: [
    {
      id: "sub-mobile-1",
      name: "Flex Plus 100 GB",
      category: "Mobile",
      identifier: "+674 5000 0198",
      monthlyPriceMur: 1150,
      renewalDate: "1st of next cycle",
      status: "Active",
    },
    {
      id: "sub-fiber-1",
      name: "Home Fiber 200",
      category: "Broadband",
      identifier: "FTH-DEMO-204",
      monthlyPriceMur: 1790,
      renewalDate: "1st of next cycle",
      status: "Active",
    },
    {
      id: "sub-voice-1",
      name: "Travel Roaming Pack (Standby)",
      category: "Voice",
      identifier: "ROAM-DEMO-09",
      monthlyPriceMur: 0,
      renewalDate: "On demand",
      status: "Scheduled",
    },
  ],
  usage: {
    dataUsedGb: 42.6,
    dataLimitGb: 100,
    voiceUsedMin: 318,
    voiceLimitMin: 1000,
    smsUsed: 44,
    smsLimit: 500,
    cycleLabel: "Sample Billing Cycle",
    dailyBreakdown: [
      { day: "Mon", gb: 4.8 },
      { day: "Tue", gb: 6.2 },
      { day: "Wed", gb: 5.1 },
      { day: "Thu", gb: 7.4 },
      { day: "Fri", gb: 6.9 },
      { day: "Sat", gb: 7.1 },
      { day: "Sun", gb: 5.1 },
    ],
  },
  invoices: [
    {
      id: "inv-demo-003",
      reference: "DEMO-INV-2026-12",
      period: "December 2026 (Sample)",
      issuedDate: "01 Dec 2026",
      dueDate: "15 Dec 2026",
      amountMur: 2940,
      status: "Due",
      method: "Awaiting payment integration",
      lineItems: [
        { label: "Flex Plus 100 GB", description: "Monthly mobile plan (illustrative)", amountMur: 1150 },
        { label: "Home Fiber 200", description: "Monthly broadband service (illustrative)", amountMur: 1790 },
        { label: "Usage overages", description: "None recorded in sample cycle", amountMur: 0 },
      ],
    },
    {
      id: "inv-demo-002",
      reference: "DEMO-INV-2026-11",
      period: "November 2026 (Sample)",
      issuedDate: "01 Nov 2026",
      dueDate: "15 Nov 2026",
      amountMur: 2940,
      status: "Paid",
      method: "Bank transfer (sample)",
      lineItems: [
        { label: "Flex Plus 100 GB", description: "Monthly mobile plan (illustrative)", amountMur: 1150 },
        { label: "Home Fiber 200", description: "Monthly broadband service (illustrative)", amountMur: 1790 },
      ],
    },
    {
      id: "inv-demo-001",
      reference: "DEMO-INV-2026-10",
      period: "October 2026 (Sample)",
      issuedDate: "01 Oct 2026",
      dueDate: "15 Oct 2026",
      amountMur: 2790,
      status: "Paid",
      method: "Card ending 0000 (sample)",
      lineItems: [
        { label: "Flex Plus 100 GB", description: "Monthly mobile plan (illustrative)", amountMur: 1150 },
        { label: "Home Fiber 200", description: "Monthly broadband service (illustrative)", amountMur: 1790 },
        { label: "Promo adjustment", description: "Illustrative sample credit", amountMur: -150 },
      ],
    },
  ],
  recentActivity: [
    {
      id: "act-1",
      date: "Sample Day 26",
      category: "Data",
      description: "Mobile data session (sample)",
      quantity: "1.4 GB",
      chargeMur: 0,
    },
    {
      id: "act-2",
      date: "Sample Day 25",
      category: "Voice",
      description: "Local voice calls (sample)",
      quantity: "18 min",
      chargeMur: 0,
    },
    {
      id: "act-3",
      date: "Sample Day 24",
      category: "Payment",
      description: "Sample prior cycle settlement",
      quantity: "DEMO-INV-2026-11",
      chargeMur: 2940,
    },
    {
      id: "act-4",
      date: "Sample Day 22",
      category: "SMS",
      description: "Standard local SMS (sample)",
      quantity: "4 msgs",
      chargeMur: 0,
    },
  ],
  paymentMethods: [
    {
      id: "pm-card-demo",
      type: "Card",
      label: "Placeholder Card (Not Connected)",
      maskedDetail: "•••• •••• •••• 0000",
      isDefault: true,
      verified: false,
    },
    {
      id: "pm-bank-demo",
      type: "Bank Transfer",
      label: "Local Bank Transfer (Placeholder)",
      maskedDetail: "Configured after backend setup",
      isDefault: false,
      verified: false,
    },
  ],
  preferences: {
    usageAlerts: true,
    billingReminders: true,
    smsAlerts: true,
    emailUpdates: false,
    productNews: false,
    twoFactorEnabled: false,
    preferredLanguage: "en",
    timezone: "Pacific/Nauru (UTC+12)",
    dateFormat: "DD/MM/YYYY",
  },
};

export const demoPortalService: TelecomPortalService = {
  async getPortalSnapshot(): Promise<PortalSnapshot> {
    return DEMO_PORTAL_SNAPSHOT;
  },

  async submitContactInquiry(payload: ContactSubmissionPayload): Promise<SubmissionResult> {
    void payload;
    return {
      mode: "demo",
      accepted: false,
      message:
        "Form validation passed, but no email or CRM backend is connected yet. Please connect POST /api/contact before accepting live submissions.",
    };
  },
};
