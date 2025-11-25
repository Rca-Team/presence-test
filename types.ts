export enum StatusType {
  ONLINE = 'ONLINE',
  BUSY = 'BUSY',
  MEETING = 'MEETING',
  AWAY = 'AWAY',
  OFFLINE = 'OFFLINE',
  FOCUS = 'FOCUS'
}

export interface UserStatus {
  type: StatusType;
  message: string;
  emoji: string;
  lastUpdated: Date;
}

export interface User {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  status: UserStatus;
  location: string;
}

export interface TeamStats {
  onlineCount: number;
  meetingCount: number;
  focusCount: number;
  total: number;
}