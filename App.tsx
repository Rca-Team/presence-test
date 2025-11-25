import React, { useState, useEffect } from 'react';
import { User, StatusType, TeamStats } from './types';
import { UserCard } from './components/UserCard';
import { UpdateStatus } from './components/UpdateStatus';
import { Sidebar } from './components/Sidebar';
import { generateTeamSummary } from './services/geminiService';
import { Sparkles, Users, Coffee, Zap } from 'lucide-react';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Gaurav Kumar',
    role: 'Senior Frontend Engineer',
    avatarUrl: 'https://picsum.photos/200/200?random=1',
    location: 'Bangalore, IN',
    status: {
      type: StatusType.BUSY,
      message: 'Refactoring the main dashboard layout',
      emoji: '👨‍💻',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 15) // 15 mins ago
    }
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Product Designer',
    avatarUrl: 'https://picsum.photos/200/200?random=2',
    location: 'San Francisco, CA',
    status: {
      type: StatusType.FOCUS,
      message: 'Deep work: Design system updates',
      emoji: '🎨',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 60) // 1 hour ago
    }
  },
  {
    id: '3',
    name: 'Alex Rivera',
    role: 'Engineering Manager',
    avatarUrl: 'https://picsum.photos/200/200?random=3',
    location: 'New York, NY',
    status: {
      type: StatusType.MEETING,
      message: 'Weekly Sync w/ Leadership',
      emoji: '📅',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 5) // 5 mins ago
    }
  },
  {
    id: '4',
    name: 'Priya Patel',
    role: 'Backend Developer',
    avatarUrl: 'https://picsum.photos/200/200?random=4',
    location: 'London, UK',
    status: {
      type: StatusType.ONLINE,
      message: 'Reviewing PRs',
      emoji: '👀',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 30)
    }
  },
  {
    id: '5',
    name: 'David Kim',
    role: 'DevOps Engineer',
    avatarUrl: 'https://picsum.photos/200/200?random=5',
    location: 'Seoul, KR',
    status: {
      type: StatusType.AWAY,
      message: 'Lunch break',
      emoji: '🍱',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 45)
    }
  },
   {
    id: '6',
    name: 'Emma Wilson',
    role: 'QA Specialist',
    avatarUrl: 'https://picsum.photos/200/200?random=6',
    location: 'Austin, TX',
    status: {
      type: StatusType.OFFLINE,
      message: 'Out of office',
      emoji: '🏡',
      lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 12)
    }
  }
];

const INITIAL_CURRENT_USER: User = {
    id: 'me',
    name: 'You',
    role: 'Full Stack Developer',
    avatarUrl: 'https://picsum.photos/200/200?random=99',
    location: 'Remote',
    status: {
        type: StatusType.ONLINE,
        message: 'Exploring the new Presence app',
        emoji: '👋',
        lastUpdated: new Date()
    }
};

export default function App() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_CURRENT_USER);
  const [teamSummary, setTeamSummary] = useState<string>('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  // Calculate stats
  const stats: TeamStats = {
    total: users.length + 1,
    onlineCount: users.filter(u => u.status.type === StatusType.ONLINE).length + (currentUser.status.type === StatusType.ONLINE ? 1 : 0),
    meetingCount: users.filter(u => u.status.type === StatusType.MEETING).length + (currentUser.status.type === StatusType.MEETING ? 1 : 0),
    focusCount: users.filter(u => u.status.type === StatusType.FOCUS).length + (currentUser.status.type === StatusType.FOCUS ? 1 : 0),
  };

  useEffect(() => {
    const fetchSummary = async () => {
      setLoadingSummary(true);
      const summary = await generateTeamSummary([currentUser, ...users]);
      setTeamSummary(summary);
      setLoadingSummary(false);
    };
    
    // Initial fetch (debounce in real app)
    fetchSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser.status.message]); // Re-generate when my status changes

  const handleStatusUpdate = (newStatus: Partial<typeof currentUser.status>) => {
    setCurrentUser(prev => ({
      ...prev,
      status: { ...prev.status, ...newStatus, lastUpdated: new Date() }
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      
      <main className="flex-1 ml-20 lg:ml-64 p-4 lg:p-8 transition-all duration-300">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Team Presence</h1>
            <p className="text-slate-500 text-sm mt-1">Real-time collaboration dashboard</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex text-right flex-col">
                <span className="text-sm font-semibold text-slate-900">{currentUser.name}</span>
                <span className="text-xs text-slate-500">{currentUser.role}</span>
             </div>
             <img src={currentUser.avatarUrl} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="Profile" />
          </div>
        </header>

        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Quick Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={<Users className="text-blue-500" />} label="Online" value={stats.onlineCount} color="bg-blue-50" />
            <StatCard icon={<Zap className="text-indigo-500" />} label="Focus Mode" value={stats.focusCount} color="bg-indigo-50" />
            <StatCard icon={<Coffee className="text-yellow-600" />} label="In Meetings" value={stats.meetingCount} color="bg-yellow-50" />
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-4 text-white shadow-lg flex flex-col justify-between">
               <div className="flex items-start justify-between">
                 <Sparkles size={20} className="text-indigo-200" />
                 <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded">AI Insight</span>
               </div>
               <p className="text-sm font-medium mt-2 leading-relaxed opacity-90">
                 {loadingSummary ? "Analyzing team pulse..." : teamSummary || "Team is active."}
               </p>
            </div>
          </div>

          <UpdateStatus 
            currentStatus={currentUser.status} 
            onUpdate={handleStatusUpdate} 
          />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800">Team Members ({users.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* Render Current User First */}
               <div className="relative group">
                 <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl opacity-30 group-hover:opacity-100 transition duration-300 blur-sm"></div>
                 <div className="relative">
                   <UserCard user={currentUser} />
                 </div>
               </div>

               {/* Render Other Users */}
              {users.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>