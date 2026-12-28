/**
 * Service interfaces separating UI from backend telecom integrations.
 * Replace demo adapters with real API clients when backend endpoints are ready.
 */

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  accountType: "Prepaid" | "Postpaid" | "Business";
  status: "Active" | "Pending" | "Suspended";
  addressDistrict: string;
  postalCode: string;
  memberSince: string;
}

export interface ServiceSubscription {
  id: string;
  name: string;
  category: "Mobile" | "Broadband" | "Voice";
  identifier: string;
  monthlyPriceMur: number;
  renewalDate: string;
  status: "Active" | "Renewing Soon" | "Scheduled";
}

export interface UsageSummary {
  dataUsedGb: number;
  dataLimitGb: number;
  voiceUsedMin: number;
  voiceLimitMin: number;
  smsUsed: number;
  smsLimit: number;
  cycleLabel: string;
  dailyBreakdown: Array<{ day: string; gb: number }>;
}

export interface InvoiceRecord {
  id: string;
  reference: string;
  period: string;
  issuedDate: string;
  dueDate: string;
  amountMur: number;
  status: "Paid" | "Due" | "Scheduled";
  method: string;
  lineItems: Array<{ label: string; description: string; amountMur: number }>;
}

export interface UsageLogItem {
  id: string;
  date: string;
  category: "Data" | "Voice" | "SMS" | "Payment";
  description: string;
  quantity: string;
  chargeMur: number;
}

export interface PaymentMethodItem {
  id: string;
  type: "Card" | "Bank Transfer" | "Mobile Wallet";
  label: string;
  maskedDetail: string;
  isDefault: boolean;
  verified: boolean;
}

export interface NotificationPrefs {
  usageAlerts: boolean;
  billingReminders: boolean;
  smsAlerts: boolean;
  emailUpdates: boolean;
  productNews: boolean;
  twoFactorEnabled: boolean;
  preferredLanguage: "en" | "fr" | "ta";
  timezone: string;
  dateFormat: "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
}

export interface PortalSnapshot {
  isDemoData: true;
  profile: CustomerProfile;
  balanceMur: number;
  subscriptions: ServiceSubscription[];
  usage: UsageSummary;
  invoices: InvoiceRecord[];
  recentActivity: UsageLogItem[];
  paymentMethods: PaymentMethodItem[];
  preferences: NotificationPrefs;
}

export interface ContactSubmissionPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface SubmissionResult {
  mode: "demo" | "live";
  accepted: boolean;
  message: string;
}

export interface TelecomPortalService {
  getPortalSnapshot(): Promise<PortalSnapshot>;
  submitContactInquiry(payload: ContactSubmissionPayload): Promise<SubmissionResult>;
}
