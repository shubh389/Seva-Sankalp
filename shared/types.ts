// Health Records Types
export interface HealthRecord {
  id: string;
  type:
    | "Lab Results"
    | "Prescription"
    | "Imaging"
    | "Consultation"
    | "Surgery"
    | "Vaccination";
  date: string;
  provider: string;
  status:
    | "Normal"
    | "Abnormal"
    | "Pending"
    | "Active"
    | "Complete"
    | "Cancelled";
  description: string;
  details?: {
    diagnosis?: string;
    medication?: string;
    dosage?: string;
    notes?: string;
    attachments?: string[];
  };
  confidenceLevel?: number;
  accessLevel: "public" | "private" | "emergency";
}

// AI Insights Types
export interface AIInsight {
  id: string;
  type:
    | "Risk Assessment"
    | "Health Trend"
    | "Preventive Care"
    | "Medication Alert"
    | "Lifestyle Recommendation";
  message: string;
  confidence: number;
  severity: "low" | "medium" | "high" | "critical";
  icon: string;
  recommendations?: string[];
  relatedRecords?: string[];
  generatedAt: string;
  expiresAt?: string;
}

// Access Log Types
export interface AccessLog {
  id: string;
  accessor: string;
  walletAddress: string;
  accessTime: string;
  purpose: string;
  status: "Granted" | "Pending" | "Denied" | "Expired" | "Revoked";
  accessLevel:
    | "Read Only"
    | "Full Access"
    | "Emergency Only"
    | "Specific Records";
  duration: string;
  recordsAccessed?: string[];
  ipAddress?: string;
  browserInfo?: string;
}

// Grant Access Types
export interface AccessGrant {
  id: string;
  providerName: string;
  walletAddress: string;
  accessLevel:
    | "Read Only"
    | "Full Access"
    | "Emergency Only"
    | "Specific Records";
  duration: string;
  purpose: string;
  specificRecords?: string[];
  grantedAt: string;
  expiresAt: string;
  status: "Active" | "Pending" | "Expired" | "Revoked";
  conditions?: string[];
}

// Health Metrics Types
export interface HealthMetric {
  id: string;
  type:
    | "Blood Pressure"
    | "Heart Rate"
    | "Weight"
    | "Blood Sugar"
    | "Cholesterol"
    | "BMI";
  value: string | number;
  unit: string;
  date: string;
  trend: "up" | "down" | "stable";
  trendPercentage: number;
  normalRange: {
    min: number;
    max: number;
  };
  notes?: string;
}

// Smart Contract Function Types
export interface SmartContractFunction {
  name: string;
  parameters: Record<string, any>;
  gasEstimate?: number;
  requiresSignature: boolean;
}

// API Response Types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// User Profile Types
export interface UserProfile {
  id: string;
  walletAddress: string;
  name?: string;
  email?: string;
  dateOfBirth?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  preferences: {
    dataSharing: boolean;
    aiAnalysis: boolean;
    notifications: boolean;
    emergencyAccess: boolean;
  };
  verificationStatus: "pending" | "verified" | "rejected";
}
