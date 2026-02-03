
import React from 'react';

export enum CampaignState {
  DRAFT = 'Draft',
  RUNNING = 'Running',
  PAUSED = 'Paused',
  COMPLETED = 'Completed'
}

export enum CampaignStatus {
  HOT = 'Hot',
  WARM = 'Warm',
  COOL = 'Cool',
  CONVERTED = 'Converted'
}

export interface Lead {
  id: string;
  name: string;
  email: string;
}

export interface Campaign {
  id: string;
  name: string;
  goal: 'Cold Outreach' | 'Follow-up';
  leads: Lead[];
  sent: number;
  opened: number;
  replies: number;
  conversions: number;
  status: CampaignStatus;
  state: CampaignState;
  createdAt: string;
  // New fields for persistence and editing
  subject?: string;
  body?: string;
  emailsPerDay?: number;
  startTime?: string;
}

export interface StatItem {
  label: string;
  value: string | number;
  trend?: number;
  icon: React.ReactNode;
}
