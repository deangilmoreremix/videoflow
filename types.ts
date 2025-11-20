export interface User {
  id: string;
  email: string;
  fullName: string;
  credits: number;
}

export interface Video {
  id: string;
  thumbnailUrl: string;
  videoUrl?: string;
  script: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  type: 'single' | 'bulk';
}

export interface BulkJob {
  id: string;
  name: string;
  totalLeads: number;
  completedLeads: number;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
}

export interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  language: string;
  previewUrl: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: any;
}