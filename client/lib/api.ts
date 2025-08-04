import {
  APIResponse,
  HealthRecord,
  AIInsight,
  AccessLog,
  AccessGrant,
  HealthMetric,
} from "@shared/types";
import {
  getHealthRecords,
  getAIInsights,
  getAccessLogs,
  getAccessGrants,
  getHealthMetrics,
} from "./mockData";

// API Base Configuration
const API_BASE_URL = "/api";

// Generic API call function
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<APIResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    return {
      success: response.ok,
      data: response.ok ? data : undefined,
      error: !response.ok ? data.error || "API call failed" : undefined,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
      timestamp: new Date().toISOString(),
    };
  }
}

// Health Records API
export const healthRecordsAPI = {
  async fetchRecords(filters?: {
    type?: string;
    dateRange?: string;
  }): Promise<HealthRecord[]> {
    // For now, use mock data. In production, this would call the real API
    return await getHealthRecords(filters);
  },

  async uploadRecord(
    record: Omit<HealthRecord, "id">,
  ): Promise<APIResponse<HealthRecord>> {
    const result = await apiCall<HealthRecord>("/health-records", {
      method: "POST",
      body: JSON.stringify(record),
    });
    return result;
  },

  async updateRecord(
    id: string,
    updates: Partial<HealthRecord>,
  ): Promise<APIResponse<HealthRecord>> {
    const result = await apiCall<HealthRecord>(`/health-records/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    });
    return result;
  },

  async deleteRecord(id: string): Promise<APIResponse<void>> {
    const result = await apiCall<void>(`/health-records/${id}`, {
      method: "DELETE",
    });
    return result;
  },
};

// AI Insights API
export const aiInsightsAPI = {
  async fetchInsights(): Promise<AIInsight[]> {
    return await getAIInsights();
  },

  async generateNewInsights(): Promise<APIResponse<AIInsight[]>> {
    // Simulate AI analysis generation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const insights = await getAIInsights();
    return {
      success: true,
      data: insights,
      timestamp: new Date().toISOString(),
    };
  },

  async requestSpecificAnalysis(
    type: string,
    recordIds: string[],
  ): Promise<APIResponse<AIInsight>> {
    const result = await apiCall<AIInsight>("/ai/analyze", {
      method: "POST",
      body: JSON.stringify({ type, recordIds }),
    });
    return result;
  },
};

// Access Control API
export const accessControlAPI = {
  async fetchAccessLogs(): Promise<AccessLog[]> {
    return await getAccessLogs();
  },

  async fetchAccessGrants(): Promise<AccessGrant[]> {
    return await getAccessGrants();
  },

  async grantAccess(
    grant: Omit<AccessGrant, "id" | "grantedAt" | "status">,
  ): Promise<APIResponse<AccessGrant>> {
    const result = await apiCall<AccessGrant>("/access/grant", {
      method: "POST",
      body: JSON.stringify(grant),
    });
    return result;
  },

  async revokeAccess(grantId: string): Promise<APIResponse<void>> {
    const result = await apiCall<void>(`/access/revoke/${grantId}`, {
      method: "DELETE",
    });
    return result;
  },

  async updateAccessGrant(
    grantId: string,
    updates: Partial<AccessGrant>,
  ): Promise<APIResponse<AccessGrant>> {
    const result = await apiCall<AccessGrant>(`/access/grant/${grantId}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    });
    return result;
  },
};

// Health Metrics API
export const healthMetricsAPI = {
  async fetchMetrics(): Promise<HealthMetric[]> {
    return await getHealthMetrics();
  },

  async addMetric(
    metric: Omit<HealthMetric, "id">,
  ): Promise<APIResponse<HealthMetric>> {
    const result = await apiCall<HealthMetric>("/health-metrics", {
      method: "POST",
      body: JSON.stringify(metric),
    });
    return result;
  },

  async getHealthScore(): Promise<
    APIResponse<{ score: number; factors: string[] }>
  > {
    // Simulate health score calculation
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      success: true,
      data: {
        score: 87,
        factors: [
          "Regular exercise",
          "Healthy diet",
          "Good sleep patterns",
          "Low stress levels",
        ],
      },
      timestamp: new Date().toISOString(),
    };
  },
};

// Smart Contract Simulation Functions
export const smartContractAPI = {
  async grantAccess(
    providerAddress: string,
    accessLevel: string,
    duration: string,
    purpose: string,
  ): Promise<APIResponse<{ transactionHash: string; gasUsed: number }>> {
    // Simulate smart contract interaction
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return {
      success: true,
      data: {
        transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        gasUsed: Math.floor(Math.random() * 100000) + 50000,
      },
      timestamp: new Date().toISOString(),
    };
  },

  async revokeAccess(
    grantId: string,
  ): Promise<APIResponse<{ transactionHash: string }>> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      success: true,
      data: {
        transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      },
      timestamp: new Date().toISOString(),
    };
  },

  async verifyAccess(
    providerAddress: string,
    requesterAddress: string,
  ): Promise<
    APIResponse<{ hasAccess: boolean; accessLevel: string; expiresAt: string }>
  > {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      data: {
        hasAccess: true,
        accessLevel: "Read Only",
        expiresAt: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000,
        ).toISOString(),
      },
      timestamp: new Date().toISOString(),
    };
  },
};

// Wallet Connection API
export const walletAPI = {
  async connectWallet(
    walletType: "metamask" | "walletconnect",
  ): Promise<APIResponse<{ address: string; chainId: number }>> {
    // Simulate wallet connection
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      success: true,
      data: {
        address: `0x${Math.random().toString(16).substr(2, 40)}`,
        chainId: 1,
      },
      timestamp: new Date().toISOString(),
    };
  },

  async signMessage(
    message: string,
  ): Promise<APIResponse<{ signature: string }>> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
      success: true,
      data: {
        signature: `0x${Math.random().toString(16).substr(2, 130)}`,
      },
      timestamp: new Date().toISOString(),
    };
  },

  async getWalletInfo(): Promise<
    APIResponse<{ address: string; balance: string; network: string }>
  > {
    return {
      success: true,
      data: {
        address: "0x742d35Cc6451C8742d35Cc6451C8742d35Cc7bc2",
        balance: "1.234 ETH",
        network: "Ethereum Mainnet",
      },
      timestamp: new Date().toISOString(),
    };
  },
};
