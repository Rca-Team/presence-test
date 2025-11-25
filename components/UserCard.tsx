import React from 'react';
import { User } from '../types';
import { StatusBadge } from './StatusBadge';
import { Clock, MapPin } from 'lucide-react';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={user.avatarUrl} 
              alt={user.name} 
              className="w-12 h-12 rounded-full object-cover border border-slate-100"
            />
            <div className="absolute -bottom-1 -right-1">
              <StatusBadge type={user.status.type} />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">{user.name}</h3>
            <p className="text-xs text-slate-500">{user.role}</p>
          </div>
        </div>
        <span className="text-2xl" role="img" aria-label="status emoji">
          {user.status.emoji}
        </span>
      </div>

      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
        <p className="text-sm text-slate-700 font-medium">
          {user.status.message || "No status message"}
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-2">
        <div className="flex items-center gap-1">
          <MapPin size={12} />
          <span>{user.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>{user.status.lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
};