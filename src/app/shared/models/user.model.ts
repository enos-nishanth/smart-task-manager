export interface User {
  userId: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  role: 'User' | 'TeamLead' | 'Admin';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}