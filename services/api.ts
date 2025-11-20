import { User, Video, BulkJob, Voice } from '../types';

// Mock Data
const MOCK_USER: User = {
  id: 'u-123',
  email: 'demo@videoflow.ai',
  fullName: 'Alex Creator',
  credits: 1500
};

const MOCK_VIDEOS: Video[] = [
  { id: 'v-1', thumbnailUrl: 'https://picsum.photos/400/600?random=1', script: 'Hi John, checking in...', status: 'completed', createdAt: '2023-10-25T10:00:00Z', type: 'single' },
  { id: 'v-2', thumbnailUrl: 'https://picsum.photos/400/600?random=2', script: 'Hello Sarah, exclusive offer...', status: 'processing', createdAt: '2023-10-26T14:30:00Z', type: 'bulk' },
  { id: 'v-3', thumbnailUrl: 'https://picsum.photos/400/600?random=3', script: 'Hey Mike, quick question...', status: 'completed', createdAt: '2023-10-24T09:15:00Z', type: 'bulk' },
];

const MOCK_JOBS: BulkJob[] = [
  { id: 'j-1', name: 'Q4 Outreach Campaign', totalLeads: 500, completedLeads: 500, status: 'completed', createdAt: '2023-10-20' },
  { id: 'j-2', name: 'Webinar Invites', totalLeads: 200, completedLeads: 45, status: 'processing', createdAt: '2023-10-26' },
];

const MOCK_VOICES: Voice[] = [
  { id: 'en-US-1', name: 'James (Professional)', gender: 'male', language: 'English (US)', previewUrl: '#' },
  { id: 'en-US-2', name: 'Emma (Friendly)', gender: 'female', language: 'English (US)', previewUrl: '#' },
  { id: 'es-ES-1', name: 'Mateo', gender: 'male', language: 'Spanish', previewUrl: '#' },
];

// Simulation Helpers
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
      await delay(1000);
      // Accept any login for demo
      return { user: MOCK_USER, token: 'jwt-mock-token' };
    },
    me: async (): Promise<User> => {
      await delay(500);
      return MOCK_USER;
    }
  },
  avatar: {
    getVoices: async (): Promise<Voice[]> => {
      await delay(800);
      return MOCK_VOICES;
    },
    generateSingle: async (script: string, voiceId: string, image: File | null): Promise<Video> => {
      await delay(2000);
      return {
        id: `v-${Date.now()}`,
        thumbnailUrl: image ? URL.createObjectURL(image) : 'https://picsum.photos/400/600',
        script,
        status: 'processing',
        createdAt: new Date().toISOString(),
        type: 'single'
      };
    },
    getVideos: async (): Promise<Video[]> => {
      await delay(600);
      return MOCK_VIDEOS;
    }
  },
  bulk: {
    uploadCsv: async (file: File): Promise<{ headers: string[]; rowCount: number }> => {
      await delay(1500);
      return {
        headers: ['FirstName', 'LastName', 'Company', 'Email', 'Website'],
        rowCount: 142
      };
    },
    startJob: async (name: string, count: number): Promise<BulkJob> => {
      await delay(1000);
      return {
        id: `j-${Date.now()}`,
        name,
        totalLeads: count,
        completedLeads: 0,
        status: 'processing',
        createdAt: new Date().toISOString()
      };
    },
    getJobs: async (): Promise<BulkJob[]> => {
      await delay(600);
      return MOCK_JOBS;
    }
  }
};