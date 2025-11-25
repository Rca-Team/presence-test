import React, { useState } from 'react';
import { StatusType, UserStatus } from '../types';
import { suggestStatus } from '../services/geminiService';
import { Sparkles, Loader2, Send } from 'lucide-react';

interface UpdateStatusProps {
  currentStatus: UserStatus;
  onUpdate: (newStatus: Partial<UserStatus>) => void;
}

export const UpdateStatus: React.FC<UpdateStatusProps> = ({ currentStatus, onUpdate }) => {
  const [draftMessage, setDraftMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedType, setSelectedType] = useState<StatusType>(currentStatus.type);

  const handleAISuggest = async () => {
    if (!draftMessage.trim()) return;
    
    setIsGenerating(true);
    try {
      const suggestion = await suggestStatus(draftMessage);
      setDraftMessage(suggestion.message);
      
      // Heuristic to guess status type based on keyword if not provided by AI (simplified)
      const lowerMsg = suggestion.message.toLowerCase();
      if (lowerMsg.includes('meeting') || lowerMsg.includes('call')) setSelectedType(StatusType.MEETING);
      else if (lowerMsg.includes('focus') || lowerMsg.includes('coding')) setSelectedType(StatusType.FOCUS);
      else if (lowerMsg.includes('lunch') || lowerMsg.includes('break')) setSelectedType(StatusType.AWAY);
      else setSelectedType(StatusType.ONLINE);

      onUpdate({
        message: suggestion.message,
        emoji: suggestion.emoji,
        type: selectedType // Note: In a real app AI would suggest this too
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      message: draftMessage,
      type: selectedType,
      lastUpdated: new Date()
    });
    setDraftMessage('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 p-6 mb-8">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Update Your Presence</h2>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-4">
           {/* Status Type Selector */}
           <div className="flex flex-wrap gap-2">
            {Object.values(StatusType).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedType === type
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              placeholder="What are you working on?"
              className="w-full pl-4 pr-32 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
            />
            
            <div className="absolute right-2 top-2 flex items-center gap-1">
               <button
                type="button"
                onClick={handleAISuggest}
                disabled={isGenerating || !draftMessage}
                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50"
                title="AI Polish"
              >
                {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
              </button>
              <button
                type="submit"
                className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
          <p className="text-xs text-slate-400 pl-1">
            Tip: Type a rough thought and click the sparkles ✨ for AI formatting.
          </p>
        </div>

        {/* Preview Card (Mini) */}
        <div className="hidden md:block w-64 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Preview</p>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://picsum.photos/200" alt="Me" className="w-full h-full object-cover"/>
              </div>
              <div className="absolute -bottom-1 -right-1">
                 <span className={`block h-3 w-3 rounded-full ring-2 ring-white ${
                   selectedType === StatusType.ONLINE ? 'bg-green-500' :
                   selectedType === StatusType.BUSY ? 'bg-red-500' :
                   selectedType === StatusType.MEETING ? 'bg-purple-500' :
                   selectedType === StatusType.FOCUS ? 'bg-indigo-500' :
                   'bg-slate-400'
                 }`} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">{draftMessage || "..."}</p>
              <p className="text-xs text-slate-500">{selectedType}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};