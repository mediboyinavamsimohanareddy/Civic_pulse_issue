import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, X, Send, Sparkles, MessageSquare } from 'lucide-react';
import { issueService } from '../services/issueService';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const PulseBotWidget = () => {
  const { t } = useLanguage();
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am PulseBot, your AI Civic Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Do not show citizen PulseBot AI widget on admin pages or for admin users
  if (isAdmin || location.pathname.startsWith('/admin')) {
    return null;
  }

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: query }];
    setMessages(newMsgs);
    if (!textToSend) setInput('');
    setLoading(true);

    const q = query.toLowerCase();

    // Check if user is asking for issue ID lookup (e.g., #1 or issue 1 or just numbers)
    const match = query.match(/#?(\d+)/);
    if (match && (q.includes('status') || q.includes('issue') || q.includes('track') || q.startsWith('#') || !isNaN(query.trim()))) {
      const issueId = match[1];
      try {
        const issue = await issueService.getIssueById(issueId);
        if (issue) {
          setMessages([
            ...newMsgs,
            {
              sender: 'bot',
              text: `📍 Issue #${issue.id} (${issue.title}): Status is currently "${issue.status}". Priority: ${issue.priority}. Impact Score: ${issue.impactScore}/100.`
            }
          ]);
          setLoading(false);
          return;
        }
      } catch (e) {
        // Continue to generic AI response
      }
    }

    // Generic AI bot response rules
    let responseText = "I can guide you on reporting civic issues, explaining the Civic Impact Score, or looking up your issue status. Type an issue ID like #1 to check live progress!";

    if (q.includes('report') || q.includes('how to')) {
      responseText = "To report a civic issue: Click 'Report an Issue' in the sidebar, upload a photo of the pothole or waste, click 'Analyze Image with AI', set your location on the map, and tap Submit!";
    } else if (q.includes('score') || q.includes('impact') || q.includes('formula')) {
      responseText = "The Civic Impact Score (0–100) is calculated as: (35% Severity) + (30% Urgency) + (20% Public Impact) + (15% Community Votes). Scores 80+ are assigned HIGH priority.";
    } else if (q.includes('duplicate') || q.includes('same')) {
      responseText = "Our system uses Haversine geospatial radius detection to match nearby unresolved issues of the same category and alerts municipal administrators.";
    } else if (q.includes('admin') || q.includes('who')) {
      responseText = "Municipal administrators review reports, verify AI estimates, assign field crews, and attach resolution proof photos before marking an issue RESOLVED.";
    }

    setTimeout(() => {
      setMessages([...newMsgs, { sender: 'bot', text: responseText }]);
      setLoading(false);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-3.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white rounded-full shadow-2xl flex items-center space-x-2 transition-transform transform hover:scale-105"
        >
          <Bot className="w-6 h-6 text-amber-300" />
          <span className="text-xs font-bold pr-1">PulseBot AI</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col text-slate-100 overflow-hidden h-[450px]">
          {/* Header */}
          <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-sky-500/20 text-sky-400 rounded-lg">
                <Bot className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center">{t('pulseBotHeader')} <Sparkles className="w-3 h-3 text-amber-400 ml-1" /></h4>
                <p className="text-[10px] text-emerald-400 font-medium">{t('pulseBotSubtext')}</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3.5 space-y-3 overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-2.5 rounded-xl ${m.sender === 'user' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-200 border border-slate-700'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-[10px] text-slate-400 italic">PulseBot is thinking...</div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center space-x-1.5 overflow-x-auto text-[10px]">
            <button onClick={() => handleSend("How to report issue?")} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-sky-300 whitespace-nowrap">
              How to report?
            </button>
            <button onClick={() => handleSend("What is Impact Score?")} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-amber-300 whitespace-nowrap">
              Impact Score?
            </button>
            <button onClick={() => handleSend("#1")} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-emerald-300 whitespace-nowrap">
              Check #1
            </button>
          </div>

          {/* Input Box */}
          <div className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question or enter issue ID..."
              className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <button onClick={() => handleSend()} className="p-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl">
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
