export interface StoreZone {
  id: string;
  name: string;
  type: 'entrance' | 'aisle' | 'produce' | 'dairy' | 'checkout' | 'bakery' | 'promotional';
  x: number; // percentage in 2D map
  y: number;
  width: number;
  height: number;
  currentShoppers: number;
  avgDwellTimeMinutes: number;
  trafficTrend: string;
  activityLevel: 'low' | 'medium' | 'high'; // low (green), med (yellow), high (red)
  inventoryStatus: 'Optimal' | 'Replenishment Alert' | 'Depleting Fast';
  cameraOnline: boolean;
  aiInsight: string;
}

export interface QueueCounter {
  id: number;
  name: string;
  status: 'active' | 'closed';
  currentCustomers: number;
  avgServiceTimeSec: number;
  operatorName?: string;
  predictedWaitMin: number;
}

export interface Recommendation {
  id: string;
  priority: 'high' | 'medium' | 'low';
  title: string;
  category: 'Queue' | 'Inventory' | 'Operations' | 'Energy' | 'Cross-Store';
  reason: string;
  expectedImpact: string;
  confidenceScore: number;
  suggestedAction: string;
  status: 'pending' | 'simulated' | 'reviewed' | 'dismissed';
}

export interface AnomalyItem {
  id: string;
  title: string;
  location: string;
  observedMetric: string;
  baselineMetric: string;
  severity: 'high' | 'medium' | 'low';
  detectedTime: string;
  neutralExplanation: string;
  contributingFactors: string[];
}

export interface StoreLocation {
  id: string;
  code: string;
  name: string;
  city: string;
  region: string;
  footfallToday: number;
  inventoryHealth: number; // percentage
  queueHealth: number;
  overallScore: number;
  activeAlertsCount: number;
  camerasCount: number;
  status: 'optimal' | 'attention_needed' | 'critical';
}

export interface NotificationAlert {
  id: string;
  time: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info';
  category: string;
  read: boolean;
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  dataHighlights?: { label: string; value: string; trend?: string }[];
  suggestedNextSteps?: string[];
  actionRecommendation?: {
    actionText: string;
    impactText: string;
  };
}
