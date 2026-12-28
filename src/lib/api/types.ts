export interface ApiSession {
  authenticated: boolean;
  msisdn: string | null;
}

export interface CrmCustomer {
  customerId: string;
  msisdn?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  status?: string;
  raw?: Record<string, unknown>;
}

export interface SubscriberWallet {
  id?: string | number;
  name?: string;
  balance?: number;
  currency?: string;
  unit?: string;
}

export interface SubscriberBucket {
  id?: string | number;
  sourceId?: string | number;
  name?: string;
  type?: string;
  remaining?: number;
  total?: number;
  unit?: string;
  expiryDate?: string;
}

export interface SubscriberPack {
  packInstanceId?: string | number;
  packId?: string | number;
  name?: string;
  status?: string;
  expiryDate?: string;
}

export interface SubscriberProfile {
  subscriberId?: string | number;
  msisdn: string;
  imsi?: string;
  supi?: string;
  serviceType?: string;
  status?: string;
  wallets: SubscriberWallet[];
  buckets: SubscriberBucket[];
  packs: SubscriberPack[];
}

export interface PackCatalogDetail {
  packId: string;
  name: string;
  description?: string;
  category?: string;
  validityDays?: number;
  raw?: Record<string, unknown>;
}

export interface SimInventoryRecord {
  iccid?: string;
  imsi: string;
  serviceType: string;
  status?: string;
}

export type BenefitType = "DATA" | "VOICE" | "SMS" | "OTHER";

export interface MobilityBundle {
  id: number;
  name: string;
  bundleCode?: string;
  status: string;
  validityDays?: number;
  serviceTypes: string[];
  benefits: BenefitType[];
  amount: number;
  currency: string;
  description?: string;
  offeringsCount: number;
}

export interface ServiceActivationInitiation {
  activationId: string;
  activationReference?: string;
  correlationId: string;
  status?: string;
  workflow?: string;
}

export interface ServiceActivationSubmission {
  activationId: string;
  activationReference?: string;
  tmfOrderId: string;
  correlationId: string;
  status?: string;
}

export type OrderTrackingState = "COMPLETED" | "FAILED" | "PENDING";

export interface OrderTrackingResult {
  tmfOrderId: string;
  serviceOrderId?: string;
  rawStatus: string;
  state: OrderTrackingState;
  attempts: number;
  message: string;
}

export interface VoucherRechargeResult {
  success: boolean;
  reference?: string;
  message: string;
}

export interface GiftCreditResult {
  success: boolean;
  uncertain?: boolean;
  reference?: string;
  message: string;
}

export interface FwaPlan {
  id: string;
  name: string;
  amount: number;
  currency: string;
  speedLabel?: string;
  description?: string;
}

export interface MobileMoneyWallet {
  walletId?: string;
  senderUserRef: string;
  status: string;
  balance: number;
  currency: string;
}

export interface MerchantPaymentResult {
  success: boolean;
  uncertain?: boolean;
  requestId: string;
  reference?: string;
  message: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  type: string;
  description: string;
  amount: number;
  currency?: string;
  reference?: string;
  balanceAfter?: number;
}

export interface MobileMoneyTransaction {
  id: string;
  date: string;
  type: string;
  status: string;
  amount: number;
  currency: string;
  reference?: string;
  description?: string;
}
