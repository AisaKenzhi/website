// Shared TypeScript Types for Portfolio 50 Projects

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  niche: string;
  status: 'development' | 'completed' | 'archived';
  thumbnail?: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Dashboard {
  id: string;
  name: string;
  widgets: Widget[];
  layout: 'grid' | 'list' | 'custom';
}

export interface Widget {
  id: string;
  type: 'chart' | 'stat' | 'table' | 'list' | 'map';
  title: string;
  data?: unknown;
  config?: Record<string, unknown>;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

export interface APIResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Sort {
  field: string;
  order: 'asc' | 'desc';
}

export interface Filter {
  field: string;
  operator: 'eq' | 'ne' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains' | 'in';
  value: unknown;
}
