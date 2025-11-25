import React from 'react';
import { StatusType } from '../types';

interface StatusBadgeProps {
  type: StatusType;
  showLabel?: boolean;
}

const getStatusColor = (type: StatusType) => {
  switch (type) {
    case StatusType.ONLINE:
      return 'bg-green-500 shadow-green-200';
    case StatusType.BUSY:
      return 'bg-red-500 shadow-red-200';
    case StatusType.MEETING:
      return 'bg-purple-500 shadow-purple-200';
    case StatusType.FOCUS:
      return 'bg-indigo-500 shadow-indigo-200';
    case StatusType.AWAY:
      return 'bg-yellow-500 shadow-yellow-200';
    case StatusType.OFFLINE:
      return 'bg-slate-400 shadow-slate-200';
    default:
      return 'bg-slate-400';
  }
};

const getStatusLabel = (type: StatusType) => {
  return type.charAt(0) + type.slice(1).toLowerCase();
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, showLabel = false }) => {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-full shadow-sm ${getStatusColor(type)} ring-2 ring-white`} />
      {showLabel && (
        <span className="text-xs font-medium text-slate-600">
          {getStatusLabel(type)}
        </span>
      )}
    </div>
  );
};