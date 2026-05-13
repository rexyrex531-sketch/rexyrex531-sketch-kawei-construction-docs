export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'team' | 'manager' | 'admin';
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  budget: number;
  status: 'planning' | 'ongoing' | 'completed';
  startDate: string;
  endDate: string;
  managerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  projectId: string;
  userId: string;
  role: string;
  joinedAt: string;
}

export interface Document {
  id: string;
  projectId: string;
  name: string;
  type: string;
  url: string;
  size: number;
  uploadedAt: string;
}

export interface ProjectUpdate {
  id: string;
  projectId: string;
  title: string;
  content: string;
  createdBy: string;
  createdAt: string;
}

export interface Quote {
  id: string;
  projectId: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  validUntil: string;
  createdAt: string;
}