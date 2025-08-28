export type StatChangeType = 'increase' | 'decrease';

export interface Stat {
  title: string;
  value: string;
  change: string;
  changeType: StatChangeType;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Appointment {
  id: string;
  clientName: string;
  service: string;
  time: string;
  avatarUrl: string;
}

export interface Subscription {
    plan: string;
    status: 'Active' | 'Inactive' | 'Pending';
    renewalDate: string;
    usage: {
        current: number;
        limit: number;
        unit: string;
    }
}

export interface MonthlyGoal {
    title: string;
    current: number;
    goal: number;
    currency: string;
}

export interface Feature {
    icon: React.ComponentType<{ className?: string }>;
    name: string;
    description: string;
}

export interface PricingPlan {
    name: string;
    price: string;
    description: string;
    features: string[];
    isPopular: boolean;
}