import {
  HealthRecord,
  AIInsight,
  AccessLog,
  AccessGrant,
  HealthMetric,
} from "@shared/types";

// Mock Health Records Data
export const mockHealthRecords: HealthRecord[] = [
  {
    id: "hr_001",
    type: "Lab Results",
    date: "2024-01-15",
    provider: "City General Hospital",
    status: "Normal",
    description: "Complete Blood Count",
    details: {
      diagnosis: "Normal blood work",
      notes: "All values within normal range. Continue current health regimen.",
      attachments: ["blood_work_20240115.pdf"],
    },
    confidenceLevel: 95,
    accessLevel: "private",
  },
  {
    id: "hr_002",
    type: "Prescription",
    date: "2024-01-10",
    provider: "Dr. Smith",
    status: "Active",
    description: "Lisinopril 10mg",
    details: {
      medication: "Lisinopril",
      dosage: "10mg once daily",
      notes: "For blood pressure management. Take in the morning with food.",
    },
    accessLevel: "private",
  },
  {
    id: "hr_003",
    type: "Imaging",
    date: "2024-01-05",
    provider: "Radiology Center",
    status: "Complete",
    description: "Chest X-Ray",
    details: {
      diagnosis: "Clear chest, no abnormalities detected",
      notes: "Routine screening. No follow-up required.",
      attachments: ["chest_xray_20240105.dcm"],
    },
    confidenceLevel: 98,
    accessLevel: "private",
  },
  {
    id: "hr_004",
    type: "Consultation",
    date: "2024-01-08",
    provider: "Dr. Johnson - Cardiology",
    status: "Complete",
    description: "Annual Cardiac Assessment",
    details: {
      diagnosis: "Excellent cardiovascular health",
      notes:
        "Continue current exercise routine. Next appointment in 12 months.",
    },
    accessLevel: "private",
  },
  {
    id: "hr_005",
    type: "Vaccination",
    date: "2024-01-12",
    provider: "City Health Department",
    status: "Complete",
    description: "Annual Flu Vaccine",
    details: {
      medication: "Influenza Vaccine 2024",
      notes:
        "No adverse reactions reported. Protection effective for current flu season.",
    },
    accessLevel: "public",
  },
];

// Mock AI Insights Data
export const mockAIInsights: AIInsight[] = [
  {
    id: "ai_001",
    type: "Risk Assessment",
    message:
      "Low cardiovascular risk based on recent vitals and exercise patterns",
    confidence: 87,
    severity: "low",
    icon: "Heart",
    recommendations: [
      "Maintain current exercise routine",
      "Continue healthy diet",
      "Monitor blood pressure monthly",
    ],
    relatedRecords: ["hr_001", "hr_004"],
    generatedAt: "2024-01-16T10:30:00Z",
  },
  {
    id: "ai_002",
    type: "Health Trend",
    message:
      "Blood pressure trending upward over last 3 months - consider lifestyle adjustments",
    confidence: 92,
    severity: "medium",
    icon: "TrendingUp",
    recommendations: [
      "Reduce sodium intake to less than 2300mg daily",
      "Increase physical activity to 150 minutes per week",
      "Practice stress management techniques",
      "Schedule follow-up in 4 weeks",
    ],
    relatedRecords: ["hr_002"],
    generatedAt: "2024-01-16T11:15:00Z",
  },
  {
    id: "ai_003",
    type: "Preventive Care",
    message: "Due for annual physical exam and cholesterol screening",
    confidence: 100,
    severity: "low",
    icon: "Activity",
    recommendations: [
      "Schedule annual physical examination",
      "Request lipid panel blood work",
      "Update vaccination records",
    ],
    generatedAt: "2024-01-16T09:45:00Z",
    expiresAt: "2024-03-16T09:45:00Z",
  },
  {
    id: "ai_004",
    type: "Medication Alert",
    message: "Lisinopril prescription expires in 2 weeks - renewal recommended",
    confidence: 100,
    severity: "medium",
    icon: "AlertCircle",
    recommendations: [
      "Contact Dr. Smith for prescription renewal",
      "Schedule follow-up appointment if needed",
      "Monitor blood pressure before renewal",
    ],
    relatedRecords: ["hr_002"],
    generatedAt: "2024-01-16T14:20:00Z",
  },
];

// Mock Access Logs Data
export const mockAccessLogs: AccessLog[] = [
  {
    id: "al_001",
    accessor: "Dr. Sarah Johnson",
    walletAddress: "0x742d35Cc6451C8742d35Cc6451C8742d35Cc7bc2",
    accessTime: "2024-01-15T14:30:00Z",
    purpose: "Routine Checkup",
    status: "Granted",
    accessLevel: "Full Access",
    duration: "2 hours",
    recordsAccessed: ["hr_001", "hr_002", "hr_004"],
    ipAddress: "192.168.1.100",
    browserInfo: "Chrome 120.0.0",
  },
  {
    id: "al_002",
    accessor: "City Hospital ER",
    walletAddress: "0x891f35Cc6451C8891f35Cc6451C8891f35Cc3d41",
    accessTime: "2024-01-12T09:15:00Z",
    purpose: "Emergency Care",
    status: "Granted",
    accessLevel: "Emergency Only",
    duration: "6 hours",
    recordsAccessed: ["hr_001", "hr_005"],
    ipAddress: "10.0.0.50",
  },
  {
    id: "al_003",
    accessor: "Insurance Provider",
    walletAddress: "0x156a35Cc6451C8156a35Cc6451C8156a35Cc8e72",
    accessTime: "2024-01-10T16:45:00Z",
    purpose: "Claims Review",
    status: "Pending",
    accessLevel: "Read Only",
    duration: "1 week",
    ipAddress: "203.0.113.45",
  },
  {
    id: "al_004",
    accessor: "Research Lab Beta",
    walletAddress: "0x567b35Cc6451C8567b35Cc6451C8567b35Cc9f83",
    accessTime: "2024-01-08T11:20:00Z",
    purpose: "Anonymized Research Study",
    status: "Granted",
    accessLevel: "Specific Records",
    duration: "30 days",
    recordsAccessed: ["hr_001"],
    ipAddress: "198.51.100.200",
  },
];

// Mock Active Access Grants
export const mockAccessGrants: AccessGrant[] = [
  {
    id: "ag_001",
    providerName: "Dr. Sarah Johnson",
    walletAddress: "0x742d35Cc6451C8742d35Cc6451C8742d35Cc7bc2",
    accessLevel: "Full Access",
    duration: "3 months",
    purpose: "Ongoing Treatment",
    grantedAt: "2023-12-15T10:00:00Z",
    expiresAt: "2024-03-15T10:00:00Z",
    status: "Active",
    conditions: [
      "Emergency access only between 6 PM - 8 AM",
      "Notify patient of all access",
    ],
  },
  {
    id: "ag_002",
    providerName: "City Hospital ER",
    walletAddress: "0x891f35Cc6451C8891f35Cc6451C8891f35Cc3d41",
    accessLevel: "Emergency Only",
    duration: "1 year",
    purpose: "Emergency Care",
    grantedAt: "2024-01-01T00:00:00Z",
    expiresAt: "2025-01-01T00:00:00Z",
    status: "Active",
    conditions: ["Life-threatening emergencies only", "Auto-expires after use"],
  },
];

// Mock Health Metrics
export const mockHealthMetrics: HealthMetric[] = [
  {
    id: "hm_001",
    type: "Blood Pressure",
    value: "125/82",
    unit: "mmHg",
    date: "2024-01-15",
    trend: "up",
    trendPercentage: 5,
    normalRange: { min: 90, max: 120 },
    notes: "Slightly elevated, monitor closely",
  },
  {
    id: "hm_002",
    type: "Heart Rate",
    value: 68,
    unit: "bpm",
    date: "2024-01-15",
    trend: "down",
    trendPercentage: -3,
    normalRange: { min: 60, max: 100 },
  },
  {
    id: "hm_003",
    type: "Weight",
    value: 72.5,
    unit: "kg",
    date: "2024-01-14",
    trend: "stable",
    trendPercentage: 0.5,
    normalRange: { min: 65, max: 80 },
  },
  {
    id: "hm_004",
    type: "Blood Sugar",
    value: 95,
    unit: "mg/dL",
    date: "2024-01-15",
    trend: "stable",
    trendPercentage: 1,
    normalRange: { min: 70, max: 100 },
  },
];

// Helper functions to simulate API calls
export const getHealthRecords = async (filters?: {
  type?: string;
  dateRange?: string;
}): Promise<HealthRecord[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  let records = [...mockHealthRecords];

  if (filters?.type) {
    records = records.filter((record) => record.type === filters.type);
  }

  if (filters?.dateRange) {
    const now = new Date();
    let startDate: Date;

    switch (filters.dateRange) {
      case "week":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "year":
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        return records;
    }

    records = records.filter((record) => new Date(record.date) >= startDate);
  }

  return records;
};

export const getAIInsights = async (): Promise<AIInsight[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return [...mockAIInsights];
};

export const getAccessLogs = async (): Promise<AccessLog[]> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return [...mockAccessLogs];
};

export const getAccessGrants = async (): Promise<AccessGrant[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...mockAccessGrants];
};

export const getHealthMetrics = async (): Promise<HealthMetric[]> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return [...mockHealthMetrics];
};
