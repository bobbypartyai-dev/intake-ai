export interface WidgetConfig {
  theme: 'dark' | 'light' | 'bold-blue' | 'warm-gold' | 'minimal';
  primaryColor: string;
  accentColor: string;
  position: 'bottom-right' | 'bottom-left';
  avatarStyle: 'initials' | 'icon';
  welcomeMessage: string;
  firmName: string;
  chatStyle: 'bubble' | 'flat' | 'card';
  showVideo: boolean;
  showQuickActions: boolean;
  quickActions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

export const defaultWidgetConfig: WidgetConfig = {
  theme: 'dark',
  primaryColor: '#1e1b4b',
  accentColor: '#3b82f6',
  position: 'bottom-right',
  avatarStyle: 'initials',
  welcomeMessage: 'Hi! Welcome to our firm. How can I help you today?',
  firmName: 'Smith & Associates',
  chatStyle: 'bubble',
  showVideo: false,
  showQuickActions: true,
  quickActions: ['I was in an accident', 'Schedule a call', 'Workers comp question'],
};

export const themePresets: Record<WidgetConfig['theme'], { primary: string; accent: string; label: string }> = {
  dark: { primary: '#1e1b4b', accent: '#3b82f6', label: 'Professional Dark' },
  light: { primary: '#ffffff', accent: '#2563eb', label: 'Clean Light' },
  'bold-blue': { primary: '#1e3a5f', accent: '#06b6d4', label: 'Bold Blue' },
  'warm-gold': { primary: '#292524', accent: '#f59e0b', label: 'Warm Gold' },
  minimal: { primary: '#18181b', accent: '#a3a3a3', label: 'Modern Minimal' },
};

export interface PricingTier {
  name: string;
  price: number;
  annualPrice: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: 99,
    annualPrice: 79,
    description: 'Perfect for solo practitioners getting started with AI intake.',
    features: [
      '1 chat widget',
      '100 conversations/mo',
      'Basic AI qualification',
      'Email support',
      'Standard response time',
      'Basic analytics',
    ],
    cta: 'Start Free Trial',
  },
  {
    name: 'Professional',
    price: 249,
    annualPrice: 199,
    description: 'For growing firms ready to maximize every lead.',
    features: [
      '3 chat widgets',
      'Unlimited conversations',
      'All AI agents (Aria, Max, Luna)',
      'Priority support',
      'Advanced analytics',
      'Multi-channel inbox',
      'Calendar integration',
      'CRM sync',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 499,
    annualPrice: 399,
    description: 'Full-scale AI intake for large firms and networks.',
    features: [
      'Unlimited widgets',
      'Unlimited conversations',
      'Custom AI training',
      'Dedicated account manager',
      'API access',
      'White-label option',
      'SSO & compliance',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Talk to Sales',
  },
];
