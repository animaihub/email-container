
import React from 'react';
import { LayoutDashboard, Megaphone, Send, Flame, Thermometer, Snowflake, CheckCircle2 } from 'lucide-react';
import { Campaign, CampaignState, CampaignStatus } from './types';

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'US Tech Outreach Q1',
    goal: 'Cold Outreach',
    leads: Array(450).fill(null).map((_, i) => ({ id: `${i}`, name: `Lead ${i}`, email: `lead${i}@example.com` })),
    sent: 450,
    opened: 120,
    replies: 24,
    conversions: 5,
    status: CampaignStatus.HOT,
    state: CampaignState.RUNNING,
    createdAt: '2024-03-01'
  },
  {
    id: '2',
    name: 'Europe Follow-up Series',
    goal: 'Follow-up',
    leads: Array(210).fill(null).map((_, i) => ({ id: `${i}`, name: `Lead ${i}`, email: `lead${i}@example.com` })),
    sent: 210,
    opened: 180,
    replies: 45,
    conversions: 12,
    status: CampaignStatus.CONVERTED,
    state: CampaignState.COMPLETED,
    createdAt: '2024-02-15'
  },
  {
    id: '3',
    name: 'Asia Expansion',
    goal: 'Cold Outreach',
    leads: Array(800).fill(null).map((_, i) => ({ id: `${i}`, name: `Lead ${i}`, email: `lead${i}@example.com` })),
    sent: 150,
    opened: 30,
    replies: 2,
    conversions: 0,
    status: CampaignStatus.COOL,
    state: CampaignState.PAUSED,
    createdAt: '2024-03-10'
  }
];

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Home Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'campaigns', label: 'Campaigns', icon: <Megaphone className="w-5 h-5" /> },
  { id: 'send', label: 'Email Send', icon: <Send className="w-5 h-5" /> },
];

export const getStatusColor = (status: CampaignStatus) => {
  switch (status) {
    case CampaignStatus.HOT: return 'bg-red-100 text-red-700 border-red-200';
    case CampaignStatus.WARM: return 'bg-orange-100 text-orange-700 border-orange-200';
    case CampaignStatus.COOL: return 'bg-blue-100 text-blue-700 border-blue-200';
    case CampaignStatus.CONVERTED: return 'bg-green-100 text-green-700 border-green-200';
  }
};

export const getStateColor = (state: CampaignState) => {
  switch (state) {
    case CampaignState.RUNNING: return 'text-green-600';
    case CampaignState.PAUSED: return 'text-orange-500';
    case CampaignState.DRAFT: return 'text-gray-400';
    case CampaignState.COMPLETED: return 'text-indigo-600';
  }
};
