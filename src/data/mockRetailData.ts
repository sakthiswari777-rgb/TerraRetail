import { StoreZone, QueueCounter, Recommendation, AnomalyItem, StoreLocation, NotificationAlert } from '../types/retail';

export const INITIAL_ZONES: StoreZone[] = [
  {
    id: 'zone-entrance',
    name: 'Main Entrance & Lobby Foyer',
    type: 'entrance',
    x: 10,
    y: 75,
    width: 20,
    height: 18,
    currentShoppers: 34,
    avgDwellTimeMinutes: 1.8,
    trafficTrend: '+18%',
    activityLevel: 'medium',
    inventoryStatus: 'Optimal',
    cameraOnline: true,
    aiInsight: 'Inflow rate steady at 48 shoppers/min. Digital signage promotion driving 32% direct turn toward Fresh Produce.'
  },
  {
    id: 'zone-produce',
    name: 'Fresh Produce & Organic Section',
    type: 'produce',
    x: 10,
    y: 15,
    width: 25,
    height: 48,
    currentShoppers: 42,
    avgDwellTimeMinutes: 6.4,
    trafficTrend: '+32%',
    activityLevel: 'high',
    inventoryStatus: 'Optimal',
    cameraOnline: true,
    aiInsight: 'High interaction rate on seasonal citrus display. Dwell time exceeds regional average by 1.8 minutes.'
  },
  {
    id: 'zone-dairy',
    name: 'Dairy & Chilled Beverages (Aisle 04)',
    type: 'dairy',
    x: 40,
    y: 15,
    width: 26,
    height: 32,
    currentShoppers: 28,
    avgDwellTimeMinutes: 4.1,
    trafficTrend: '+14%',
    activityLevel: 'medium',
    inventoryStatus: 'Replenishment Alert',
    cameraOnline: true,
    aiInsight: 'Organic Milk stock depleted to 20% on tier-2 shelf. Automated replenishment notice sent to stockroom.'
  },
  {
    id: 'zone-aisle5',
    name: 'Personal Care & Household (Aisle 05)',
    type: 'aisle',
    x: 40,
    y: 52,
    width: 26,
    height: 38,
    currentShoppers: 39,
    avgDwellTimeMinutes: 7.2,
    trafficTrend: '+32%',
    activityLevel: 'high',
    inventoryStatus: 'Optimal',
    cameraOnline: true,
    aiInsight: 'Unusual congestion: footfall is 3.2× above historical Monday baseline due to flash promotional bundle display.'
  },
  {
    id: 'zone-bakery',
    name: 'Artisan Bakery & Delicatessen',
    type: 'bakery',
    x: 72,
    y: 15,
    width: 22,
    height: 32,
    currentShoppers: 19,
    avgDwellTimeMinutes: 5.0,
    trafficTrend: '+4%',
    activityLevel: 'low',
    inventoryStatus: 'Optimal',
    cameraOnline: true,
    aiInsight: 'Steady organic traffic. Afternoon oven batch ready in 15 minutes; sensor indicates high dwell around pastry cooler.'
  },
  {
    id: 'zone-checkout',
    name: 'Express & Main Checkout Bay',
    type: 'checkout',
    x: 72,
    y: 52,
    width: 22,
    height: 40,
    currentShoppers: 24,
    avgDwellTimeMinutes: 5.8,
    trafficTrend: '+28%',
    activityLevel: 'high',
    inventoryStatus: 'Optimal',
    cameraOnline: true,
    aiInsight: 'Queue threshold exceeded on Counter 3 (11 customers). Prediction model recommends spinning up Counter 4 immediately.'
  }
];

export const INITIAL_QUEUES: QueueCounter[] = [
  {
    id: 1,
    name: 'Counter 01 (General)',
    status: 'active',
    currentCustomers: 8,
    avgServiceTimeSec: 85,
    operatorName: 'A. Sharma',
    predictedWaitMin: 4.2
  },
  {
    id: 2,
    name: 'Counter 02 (Speed/Basket)',
    status: 'active',
    currentCustomers: 4,
    avgServiceTimeSec: 48,
    operatorName: 'P. Verma',
    predictedWaitMin: 2.1
  },
  {
    id: 3,
    name: 'Counter 03 (High Volume)',
    status: 'active',
    currentCustomers: 11,
    avgServiceTimeSec: 110,
    operatorName: 'K. Mehta',
    predictedWaitMin: 8.9
  },
  {
    id: 4,
    name: 'Counter 04 (Standby / Express)',
    status: 'closed',
    currentCustomers: 0,
    avgServiceTimeSec: 60,
    predictedWaitMin: 0
  }
];

export const INITIAL_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-1',
    priority: 'high',
    title: 'Replenish Organic Whole Milk (Aisle 04)',
    category: 'Inventory',
    reason: 'Stock depth dropped below 20% with 28 active shoppers browsing dairy.',
    expectedImpact: 'Prevents out-of-stock loss of approx. 42 units over next 60 min.',
    confidenceScore: 98,
    suggestedAction: 'Dispatch Stockroom Associate to Restock Shelf 4-B with batch #419',
    status: 'pending'
  },
  {
    id: 'rec-2',
    priority: 'high',
    title: 'Open Billing Counter 04 for 20 Minutes',
    category: 'Queue',
    reason: 'Counter 3 at 11 customers; incoming checkout surge predicted in 12 min.',
    expectedImpact: 'Reduces queue dwell by 24%, cuts customer wait from 8.9 to 3.8 min.',
    confidenceScore: 94,
    suggestedAction: 'Notify Floor Lead to assign standby cashier to Counter 04.',
    status: 'pending'
  },
  {
    id: 'rec-3',
    priority: 'high',
    title: 'Review Aisle 05 Congestion & Restructure Flow',
    category: 'Operations',
    reason: 'Traffic density is 3.2× normal due to promotional endcap bottleneck.',
    expectedImpact: 'Restores continuous walking aisle clearance by 31%.',
    confidenceScore: 89,
    suggestedAction: 'Shift promotional display stand 1.5 meters toward main corridor.',
    status: 'pending'
  },
  {
    id: 'rec-4',
    priority: 'medium',
    title: 'Initiate Cross-Store Inventory Transfer (Pondicherry Promenade → Chennai Express Avenue)',
    category: 'Cross-Store',
    reason: 'Pondicherry Promenade Flagship has 14 days of excess Artisanal Olive Oil while Chennai Express Avenue has 1.2 days.',
    expectedImpact: 'Rebalances stock health without supplier lead time delay.',
    confidenceScore: 92,
    suggestedAction: 'Draft 60-unit transit request from Pondicherry White Town Store to Chennai Express Avenue Superhub.',
    status: 'pending'
  },
  {
    id: 'rec-5',
    priority: 'medium',
    title: 'Optimize Low-Occupancy Lighting in Aisle 07',
    category: 'Energy',
    reason: 'Aisle 07 occupancy <5% over last 45 min with 100% luminaire output.',
    expectedImpact: 'Reduces hourly energy draw by 14 kWh while maintaining baseline safety lumens.',
    confidenceScore: 96,
    suggestedAction: 'Trigger smart dimming preset 4 (50% ambient) until footfall increases.',
    status: 'pending'
  }
];

export const INITIAL_ANOMALIES: AnomalyItem[] = [
  {
    id: 'anom-1',
    title: 'Sudden Traffic Spike in Aisle 05',
    location: 'Aisle 05 (Personal Care)',
    observedMetric: '3.2× historical baseline (39 shoppers)',
    baselineMetric: '12 shoppers (Monday 11:00 AM)',
    severity: 'medium',
    detectedTime: '11:03 AM',
    neutralExplanation: 'Higher than anticipated cluster formed around new promotional bundle endcap. Cart turnaround velocity slowed down.',
    contributingFactors: [
      'Promotional endcap discount announcement at 10:45 AM',
      'Dual cart blockage in middle 1.8m width passage',
      'Nearby product sampling stand drawing secondary dwell'
    ]
  },
  {
    id: 'anom-2',
    title: 'Service Time Anomaly on Counter 03',
    location: 'Checkout Bay — Counter 03',
    observedMetric: '110s per transaction (+38% vs target)',
    baselineMetric: '65s nominal average',
    severity: 'high',
    detectedTime: '10:55 AM',
    neutralExplanation: 'Series of large bulk-purchase baskets combined with payment terminal re-prompt delays.',
    contributingFactors: [
      'Average basket size: 19.4 items (norm: 7.2 items)',
      'Sub-optimal barcode read on crinkled packaging',
      'High queue spillover into aisle 01 entrance'
    ]
  },
  {
    id: 'anom-3',
    title: 'Pathway Obstruction Alert',
    location: 'Corridor adjacent to Aisle 04 & Emergency Egress',
    observedMetric: 'Clear width reduced to 0.72m (minimum required: 1.20m)',
    baselineMetric: '1.50m nominal clearance',
    severity: 'medium',
    detectedTime: '10:35 AM',
    neutralExplanation: 'Temporary staging pallet left partially inside the primary pedestrian lane.',
    contributingFactors: [
      'Replenishment stock cart left unattended during mid-morning intake',
      'Wheelchair and accessibility clearance compromised'
    ]
  }
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'loc-1',
    code: 'STR-PDY-01',
    name: 'Pondicherry Promenade Flagship',
    city: 'Pondicherry',
    region: 'White Town',
    footfallToday: 1540,
    inventoryHealth: 95,
    queueHealth: 92,
    overallScore: 96,
    activeAlertsCount: 1,
    camerasCount: 28,
    status: 'optimal'
  },
  {
    id: 'loc-2',
    code: 'STR-CHE-02',
    name: 'Chennai Express Avenue Superhub',
    city: 'Chennai',
    region: 'Royapettah',
    footfallToday: 2480,
    inventoryHealth: 88,
    queueHealth: 74,
    overallScore: 88,
    activeAlertsCount: 3,
    camerasCount: 36,
    status: 'attention_needed'
  },
  {
    id: 'loc-3',
    code: 'STR-CHE-03',
    name: 'Chennai Phoenix Marketcity Hypermarket',
    city: 'Chennai',
    region: 'Velachery',
    footfallToday: 2190,
    inventoryHealth: 97,
    queueHealth: 91,
    overallScore: 95,
    activeAlertsCount: 1,
    camerasCount: 32,
    status: 'optimal'
  },
  {
    id: 'loc-4',
    code: 'STR-PDY-04',
    name: 'Pondicherry Mission Street Gourmet Mart',
    city: 'Pondicherry',
    region: 'Heritage Town',
    footfallToday: 980,
    inventoryHealth: 84,
    queueHealth: 80,
    overallScore: 86,
    activeAlertsCount: 4,
    camerasCount: 18,
    status: 'attention_needed'
  },
  {
    id: 'loc-5',
    code: 'STR-CHE-05',
    name: 'Chennai T. Nagar Grand Supercenter',
    city: 'Chennai',
    region: 'T. Nagar (Usman Rd)',
    footfallToday: 2890,
    inventoryHealth: 78,
    queueHealth: 66,
    overallScore: 80,
    activeAlertsCount: 5,
    camerasCount: 34,
    status: 'critical'
  },
  {
    id: 'loc-6',
    code: 'STR-CHE-06',
    name: 'Chennai Anna Nagar 2nd Avenue Mall',
    city: 'Chennai',
    region: 'Anna Nagar',
    footfallToday: 1380,
    inventoryHealth: 98,
    queueHealth: 95,
    overallScore: 97,
    activeAlertsCount: 0,
    camerasCount: 22,
    status: 'optimal'
  },
  {
    id: 'loc-7',
    code: 'STR-PDY-07',
    name: 'Pondicherry Auroville Gateway Superstore',
    city: 'Pondicherry',
    region: 'ECR Highway',
    footfallToday: 890,
    inventoryHealth: 96,
    queueHealth: 94,
    overallScore: 95,
    activeAlertsCount: 1,
    camerasCount: 16,
    status: 'optimal'
  },
  {
    id: 'loc-8',
    code: 'STR-CHE-08',
    name: 'Chennai OMR Tech Corridor Hyperstore',
    city: 'Chennai',
    region: 'Sholinganallur',
    footfallToday: 1740,
    inventoryHealth: 92,
    queueHealth: 88,
    overallScore: 93,
    activeAlertsCount: 2,
    camerasCount: 26,
    status: 'optimal'
  },
  {
    id: 'loc-9',
    code: 'STR-PDY-09',
    name: 'Pondicherry Goubert Beachwalk Center',
    city: 'Pondicherry',
    region: 'Goubert Avenue',
    footfallToday: 1220,
    inventoryHealth: 87,
    queueHealth: 78,
    overallScore: 87,
    activeAlertsCount: 3,
    camerasCount: 20,
    status: 'attention_needed'
  },
  {
    id: 'loc-10',
    code: 'STR-CHE-10',
    name: 'Chennai Adyar Gourmet Galleria',
    city: 'Chennai',
    region: 'Gandhi Nagar, Adyar',
    footfallToday: 960,
    inventoryHealth: 98,
    queueHealth: 96,
    overallScore: 97,
    activeAlertsCount: 0,
    camerasCount: 18,
    status: 'optimal'
  },
  {
    id: 'loc-11',
    code: 'STR-PDY-11',
    name: 'Pondicherry Villianur Bypass Retail Hub',
    city: 'Pondicherry',
    region: 'Villianur',
    footfallToday: 780,
    inventoryHealth: 91,
    queueHealth: 90,
    overallScore: 93,
    activeAlertsCount: 1,
    camerasCount: 14,
    status: 'optimal'
  },
  {
    id: 'loc-12',
    code: 'STR-CHE-12',
    name: 'Chennai Marina Bay Hypercenter',
    city: 'Chennai',
    region: 'Mylapore',
    footfallToday: 1520,
    inventoryHealth: 89,
    queueHealth: 86,
    overallScore: 91,
    activeAlertsCount: 2,
    camerasCount: 24,
    status: 'optimal'
  }
];

export const DEMO_NOTIFICATIONS: NotificationAlert[] = [
  {
    id: 'notif-1',
    time: '11:15 AM',
    title: 'Energy Optimization Opportunity',
    description: 'Aisle 07 low occupancy detected. Eco-dimming available for 14 kWh saving.',
    severity: 'info',
    category: 'Energy',
    read: false
  },
  {
    id: 'notif-2',
    time: '11:03 AM',
    title: 'Aisle 05 Abnormal Traffic Spike',
    description: 'Pedestrian density 3.2× above Monday baseline near promotional endcap.',
    severity: 'warning',
    category: 'Shopper Flow',
    read: false
  },
  {
    id: 'notif-3',
    time: '10:47 AM',
    title: 'Queue Congestion Risk Predicted',
    description: 'Counter 03 wait projected to reach 8.9 min. Recommending opening Counter 04.',
    severity: 'critical',
    category: 'Queue Management',
    read: false
  },
  {
    id: 'notif-4',
    time: '10:42 AM',
    title: 'Low Stock Detected — Shelf 4-B',
    description: 'Organic Whole Milk depleted to 20% capacity. Restock needed within 20 min.',
    severity: 'warning',
    category: 'Inventory',
    read: true
  },
  {
    id: 'notif-5',
    time: '10:35 AM',
    title: 'Accessibility Pathway Obstruction',
    description: 'Staging cart partially obstructing 1.2m egress clear width near Aisle 04.',
    severity: 'warning',
    category: 'Safety & Compliance',
    read: true
  }
];
